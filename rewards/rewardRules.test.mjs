import test from 'node:test'
import assert from 'node:assert/strict'
import {weeklyPoints, ticketPrice, purchasePoints} from './rewardRules.ts'
const day = n => ({created_at:new Date(Date.UTC(2026,2,n,12)).toISOString(), label:'Daily check-in',points:1})
const visits = n => Array.from({length:n}, (_,i)=>day(n-i))
test('one bonus per complete week across Eastern daylight saving time',()=>{
  for(const [n,amount] of [[0,0],[1,10],[6,60],[7,100],[8,110],[14,200],[28,400],[30,420]]) {
    const next=weeklyPoints(visits(n),n,n)
    assert.equal(next.balance,amount)
    assert.equal(next.unread_points,amount)
    assert.equal(next.streak,n)
  }
  const seventh=weeklyPoints(visits(7),7,1)
  assert.equal(seventh.history[0].points,40)
  assert.equal(seventh.unread_points,40)
  assert.equal(seventh.balance,ticketPrice)
  assert.equal(purchasePoints,100)
})
test('a gap restarts progress but keeps earlier awards',()=>{
  const next=weeklyPoints([day(9), ...visits(7)],8,1)
  assert.equal(next.balance,110)
  assert.equal(next.unread_points,10)
  assert.equal(next.streak,1)
  assert.equal(weeklyPoints([day(8), ...visits(6)],7,0).balance,70)
})
test('incomplete, duplicate, or non-visit records never create bonus points',()=>{
  assert.equal(weeklyPoints(visits(50),51,0),null)
  assert.equal(weeklyPoints([day(1), day(1)],2,0),null)
  assert.equal(weeklyPoints([{...day(1),points:100}],1,0),null)
  assert.equal(weeklyPoints([{...day(1),created_at:'bad'}],1,0),null)
  const justBefore={...day(1),created_at:'2026-01-02T04:59:59Z'}
  const justAfter={...day(1),created_at:'2026-01-02T05:00:00Z'}
  assert.equal(weeklyPoints([justAfter,justBefore],2,0).streak,2)
})
