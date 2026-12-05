// Integer nano-USD avoids fractional rounding at the admission boundary.
const valid = n => Number.isSafeInteger(n) && n >= 0;
export function validateBudget(value) {
  if (value === undefined) return;
  const keys = ['maxTokens','maxNanoUsd','input','cached','output','overheadTokens'];
  if (!value || Object.keys(value).length !== keys.length ||
      !keys.every(k => valid(value[k])) || value.cached > value.input)
    throw new Error('INVALID_MODEL_BUDGET');
  return Object.freeze({...value});
}

export function reserve(request, policy) {
  // Byte estimate includes system instructions and wire framing. Operator adds
  // headroom for provider templates. Only provider accounting is authoritative.
  const input = Buffer.byteLength(JSON.stringify(request)) + policy.overheadTokens;
  const output = request.max_tokens ?? request.options.num_predict;
  const tokens = input + output;
  const nanoUsd = input * policy.input + output * policy.output;
  return {tokens, nanoUsd, allowed: valid(tokens) && valid(nanoUsd) &&
    tokens <= policy.maxTokens && nanoUsd <= policy.maxNanoUsd};
}

export function account(usage, policy) {
  const {inputTokens:i, outputTokens:o, cachedInputTokens:c} = usage;
  if (!valid(i) || !valid(o) || !valid(i+o) || (c !== null && (!valid(c) || c > i)))
    return {costNanoUsd:null, accounting:'unknown'};
  const cost = (i-(c ?? 0))*policy.input + (c ?? 0)*policy.cached + o*policy.output;
  if (!valid(cost)) return {costNanoUsd:null, accounting:'unknown'};
  return {costNanoUsd:cost, accounting:c === null && policy.cached !== policy.input
    ? 'upper-estimate' : 'reported-tokens', overBudget:i+o > policy.maxTokens || cost > policy.maxNanoUsd};
}
