import test from 'node:test';
import assert from 'node:assert/strict';
import {paidPonds,filterPonds,reviewedOn} from '../ponds.js';

test('paid-pond directory is separate from open-water locations and is sourced',()=>{
 assert.ok(paidPonds.length>=5);
 assert.equal(new Set(paidPonds.map(p=>p.id)).size,paidPonds.length);
 assert.match(reviewedOn,/^\d{4}-\d{2}-\d{2}$/);
 for(const p of paidPonds){
  assert.ok(p.name&&p.region&&p.address&&p.headline);
  assert.ok(p.prices.length>0);
  assert.ok(p.guidance.length>0);
  assert.ok(p.reviewPositive&&p.reviewCaution&&p.reviewEvidence);
  assert.ok(['saltwater','freshwater','family','mixed'].includes(p.type));
  for(const link of ['website','priceUrl','photoGallery','reviewEvidence'])assert.equal(new URL(p[link]).protocol,'https:');
  for(const price of p.prices){
   assert.ok(price.amount&&price.label&&price.note);
   assert.ok(['operator','third-party','unknown'].includes(price.origin));
  }
  for(const image of p.images){
   assert.ok(image.credit&&image.caption);
   assert.equal(new URL(image.src).protocol,'https:');
   assert.equal(new URL(image.creditUrl).protocol,'https:');
  }
 }
});
test('filters locate paid fish-pond offerings without pretending all are lure ponds',()=>{
 assert.deepEqual(filterPonds(paidPonds,{query:'PUNGGOL'}).map(p=>p.id),['hook-me-up','riviera']);
 assert.ok(filterPonds(paidPonds,{type:'family'}).every(x=>x.id==='fish-woodleigh'));
 assert.ok(filterPonds(paidPonds,{type:'saltwater'}).every(x=>x.type==='saltwater'));
 assert.equal(filterPonds(paidPonds,{query:'not-a-fishing-place'}).length,0);
});
test('uncertain operators do not masquerade as officially confirmed pricing',()=>{
 const hook=paidPonds.find(p=>p.id==='hook-me-up');
 assert.ok(hook.prices.every(x=>x.origin==='third-party'));
 const aunty=paidPonds.find(p=>p.id==='aunty-pond');
 assert.ok(aunty.prices.every(x=>x.origin==='unknown'));
 const dbest=paidPonds.find(p=>p.id==='dbest');
 assert.ok(dbest.prices.every(x=>x.origin==='operator'));
});
