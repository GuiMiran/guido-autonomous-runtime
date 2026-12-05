import test from 'node:test';
import assert from 'node:assert/strict';
import {loadRepositoryContext, composeRepositoryGoal} from '../src/repository-catalog.js';
import {createModelInference} from '../src/inference.js';

test('focus reduces input, preserves evidence and refuses arbitrary paths', async () => {
  let calls = 0;
  const fetchImpl = async () => { calls++; return new Response('x'.repeat(2000)); };
  const read = sourcePath => loadRepositoryContext('GastroFlow',{fetchImpl,sourcePath});
  await assert.rejects(read('../secret'), /PATH_NOT_ALLOWLISTED/);
  const one = await read('.spectra/00-vision.md');
  assert.equal(calls,1);
  const both = await read();
  assert.deepEqual(one.evidence,[both.evidence[0]]);
  const prompt = composeRepositoryGoal('review',one);
  assert.ok(prompt.length < composeRepositoryGoal('review',both).length);
  assert.ok(prompt.endsWith('review'));
});
test('provider counters preserve zero and missing values', async () => {
  for (const modelProvider of ['ollama','openai-compatible']) {
    const local = modelProvider === 'ollama';
    const fetchImpl = async () => Response.json(local ? {response:'ok',prompt_eval_count:12,eval_count:2}
      : {choices:[{message:{content:'ok'}}],usage:{prompt_tokens:12,completion_tokens:2,prompt_tokens_details:{cached_tokens:0}}});
    let stats;
    assert.equal(await createModelInference({modelProvider,fetchImpl})('private goal',m=>stats=m),'ok');
    assert.equal(stats.inputTokens,12);
    assert.equal(stats.outputTokens,2);
    assert.equal(stats.cachedInputTokens,local ? null : 0);
    assert.ok(!JSON.stringify(stats).includes('private goal'));
  }
});
