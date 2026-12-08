import {test} from 'node:test';
import assert from 'node:assert/strict';
import {calculate} from './calculator.js';
const base = {width:20,depth:30,front:3,back:3,left:2,right:2,footprint:240,floors:2};
test('hand-calculated 600 square metre site', () => {
  const r=calculate(base);
  assert.equal(r.siteArea,600); assert.equal(r.envelopeArea,384);
  assert.equal(r.openArea,360); assert.equal(r.coverage,40);
  assert.equal(r.floorArea,480); assert.equal(r.far,.8);
  assert.deepEqual(r.warnings,[]);
});
test('oversized footprint warns without hiding the proposal',()=>{
  assert.equal(calculate({...base,footprint:400}).warnings.length,1);
});
test('overlapping setbacks leave zero space',()=>{
  const r=calculate({...base,left:12,right:12});
  assert.equal(r.envelopeArea,0); assert.equal(r.warnings.length,2);
});
test('rejects invalid values and impossible footprints',()=>{
  for(const patch of [{width:0},{depth:NaN},{front:-1},{floors:1.5},{floors:0},{footprint:601},{width:'20'},{width:Infinity}])
    assert.throws(()=>calculate({...base,...patch}));
});
test('exact envelope boundary and empty footprint',()=>{
  assert.deepEqual(calculate({...base,footprint:384}).warnings,[]);
  assert.equal(calculate({...base,footprint:0}).far,0);
});
