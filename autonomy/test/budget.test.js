import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync,rmSync,writeFileSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {createApp} from '../src/server.js';
import {createModelInference} from '../src/inference.js';
import {reserve,account} from '../src/budget.js';

const budget={maxTokens:5000,maxNanoUsd:10000000,input:1000,cached:250,output:3000,overheadTokens:128};
test('invalid policy fails closed',()=>{
  for(const b of [null,{}, {...budget,input:-1},{...budget,cached:1001},{...budget,maxTokens:1.5}])
    assert.throws(()=>createModelInference({budget:b}),/INVALID_MODEL_BUDGET/);
});
test('inclusive limits and both refusal paths',async()=>{
  const req={max_tokens:256};
  const r=reserve(req,budget);
  assert.ok(reserve(req,{...budget,maxTokens:r.tokens,maxNanoUsd:r.nanoUsd}).allowed);
  let calls=0;
  for(const limits of [{maxTokens:1},{maxNanoUsd:1}]) {
    const infer=createModelInference({budget:{...budget,...limits},fetchImpl:()=>calls++});
    await assert.rejects(infer('hello'),/MODEL_BUDGET_EXCEEDED/);
  }
  assert.equal(calls,0);
});
test('discount, incomplete counters and overruns',()=>{
  const usage={inputTokens:10,outputTokens:2,cachedInputTokens:4};
  assert.equal(account(usage,budget).costNanoUsd,13000);
  assert.equal(account({...usage,cachedInputTokens:null},budget).accounting,'upper-estimate');
  assert.equal(account({...usage,inputTokens:null},budget).costNanoUsd,null);
  assert.equal(account({...usage,cachedInputTokens:11},budget).costNanoUsd,null);
  assert.ok(account(usage,{...budget,maxTokens:11}).overBudget);
});
test('transport failure never implies zero spending',async()=>{
  let usage;
  const infer=createModelInference({budget,fetchImpl:async()=>{throw Error('timeout')}});
  await assert.rejects(infer('hello',u=>usage=u),/timeout/);
  assert.equal(usage.costNanoUsd,null);
});
test('journal recovery refuses replay and persists task accounting',async t=>{
  const dir=mkdtempSync(join(tmpdir(),'budget-'));
  t.after(()=>rmSync(dir,{recursive:true,force:true}));
  const statePath=join(dir,'tasks');
  const tasks=[{id:'old',status:'running',billingAttemptReserved:true},{id:'new',status:'queued',goal:'plan'}];
  writeFileSync(statePath,tasks.map(task=>JSON.stringify({type:'task',task})+'\n').join(''));
  let calls=0;
  const app=createApp({token:'x'.repeat(32),statePath,auditPath:join(dir,'audit'),budget,
    modelProvider:'ollama',modelFetch:async()=>{calls++;return Response.json({response:'ok',prompt_eval_count:10,eval_count:2})}});
  await app.tick();
  assert.equal(calls,1);
  assert.equal(app.getTask('old').errorCode,'BILLING_UNCERTAIN');
  assert.equal(app.getTask('new').usage.costNanoUsd,16000);
});
