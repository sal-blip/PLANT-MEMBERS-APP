import {DatabaseSync} from 'node:sqlite'
import test from 'node:test'
import assert from 'node:assert/strict'
import {checkIn,schema} from './checkInLedger.mjs'

test('server example checks the member and uses a full ledger even after fifty days',()=>{
  const db=new DatabaseSync(':memory:')
  db.exec(schema)
  const who={app:'erBlBx',verified:true,member:'one'}
  const date=i=>new Date(Date.UTC(2026,9,i,12))
  assert.throws(()=>checkIn(db,{...who,verified:false},date(1)))
  assert.throws(()=>checkIn(db,{...who,app:'drop'},date(1)))
  for(let i=1;i<=56;i++){
    assert.equal(checkIn(db,who,date(i)).newCheckIn,true)
    const retry=checkIn(db,who,date(i))
    assert.equal(retry.newCheckIn,false)
    assert.equal(retry.freePoints,i*10+Math.floor(i/7)*30)
    assert.equal(retry.streak,i)
    assert.equal(retry.history.length,Math.min(i,50))
  }
  assert.equal(checkIn(db,{...who,member:'two'},date(56)).freePoints,10)
  assert.equal(checkIn(db,who,date(58)).freePoints,810)
  db.close()
})
