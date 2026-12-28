import {test} from 'node:test'
import assert from 'node:assert/strict'
import {sandboxCheckout} from './whopSandbox.mjs'
const actor={member:'a',app:'erBlBx',environment:'sandbox',verified:true}
const pack={merchant:'test',environment:'sandbox',sku:'sample',points:500,cents:499,plan:'example'}
const request={sku:pack.sku,request_id:'sampleRequest',expected_cents:499}
const intent={...pack,member:'a',request_id:request.request_id,id:'opaque'}
const options={actor,pack,request,intent,secret:'fixture'}
const respond=(variant={})=>async (url,init)=>{
 assert.equal(url,'https://sandbox-api.whop.com/api/v1/checkout_configurations')
 const body=JSON.parse(init.body)
 assert.deepEqual(body.metadata,{club_points_intent:'opaque'})
 return Response.json({...body,id:'sandbox',purchase_url:'https://sandbox.whop.com/checkout/test',
   variant:{currency:'usd',id:pack.plan,billing_type:'one_time',renewal_price:0,initial_price:4.99,...variant}})
}
test('creates a member-bound sandbox checkout request without awarding points',async()=>{
 const {body}=await sandboxCheckout(options,respond())
 assert.equal(body.url,'https://sandbox.whop.com/checkout/test')
 assert.deepEqual(Object.keys(body).sort(),['member','request_id','sku','url'])
})
test('wrong member, wrong price, recurring charge and live configuration are blocked',async()=>{
 for(const variant of [{billing_type:'recurring'},{initial_price:49.90},{currency:'eur'},{id:'other'}])
   await assert.rejects(sandboxCheckout(options,respond(variant)),/Invalid pack/)
 for(const patch of [{environment:'live'},{member:'b'},{verified:false}]){
   await assert.rejects(sandboxCheckout({...options,actor:{...actor,...patch}},respond()),/unavailable/)
 }
})
