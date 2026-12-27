import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const profile=readFileSync(new URL('../../.github/agents/qa-governor.agent.md',import.meta.url),'utf8');
test('QA-Governor declares no tools or operational release authority',()=>{
  assert.match(profile,/^tools: \[\]$/m);
  assert.match(profile,/advisory-only/i);
  assert.match(profile,/no shell, network, writes, merge or deployment/i);
  assert.doesNotMatch(profile,/release-decision:\s*APPROVED|You decide if software can be released/i);
});
test('QA-Governor makes only bounded recommendations and fails closed on evidence gaps',()=>{
  assert.match(profile,/PENDING/);
  assert.match(profile,/NOT_EVALUATED/);
  assert.match(profile,/RECOMMEND_REVIEW/);
  assert.match(profile,/RECOMMEND_HOLD/);
  assert.match(profile,/missing, stale or mismatched evidence/i);
});
