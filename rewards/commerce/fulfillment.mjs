// Contract for a future managed guide/shop handler. Private adapters only.
// Hold funds in the SAME transaction that checks wallet balance and locks
// the SKU. A delivery timeout is ambiguous. Never charge twice or retry
// fulfillment with a new operation ID.
export async function redeemProduct(runtime, request) {
  const {actor, catalog, orders, merchant}=runtime
  if(actor?.verified!==true || !actor.member || actor.app!=='erBlBx' ||
     actor.environment!=='sandbox' || !request?.request_id ||
     !Number.isSafeInteger(request.expected_balance) || request.expected_balance<0)
    throw Error('Invalid request')
  const key={member:actor.member,request_id:request.request_id}
  let order=await orders.lookup(key)
  if(!order){
    const product=catalog.get(request.sku)
    if(!product || !['guide','product'].includes(product.kind) ||
       !Number.isSafeInteger(product.points) || product.points<=0 || !product.product_id ||
       request.expected_points!==product.points || !merchant?.supports(product.product_id) ||
       await merchant.eligible(actor.member,product.product_id)!==true)
      throw Error('Item unavailable')
    // Server must enforce distribution rules, ownership, quote, stock and
    // member + month limits here. A duplicate returns the original row.
    order=await orders.reserve({...key,sku:request.sku,product:product.product_id,points:product.points,
      expected_balance:request.expected_balance})
  }
  if(!order?.operation || order.member!==actor.member || order.request_id!==key.request_id ||
     order.sku!==request.sku || order.points!==request.expected_points)
    throw Error('Reservation mismatch')
  const reply=status=>({...key,sku:order.sku,status})
  if(order.state==='fulfilled')return reply('fulfilled')
  if(order.state!=='held')throw Error('Reservation closed')
  let result
  try{
    result=await merchant.deliverOrInspect({operation:order.operation,member:actor.member,product:order.product})
  }catch{return reply('pending')}
  if(result?.verified!==true || result.operation!==order.operation || result.member!==actor.member ||
     result.product!==order.product)return reply('pending')
  if(result.state==='rejected') {
    await orders.releaseIfHeld(order.operation)
    throw Error('Delivery rejected')
  }
  if(result.state!=='delivered'||!result.receipt)return reply('pending')
  // Idempotently commit both the member's spend and the owned item. Never
  // treat a checkout page, generated promo code or invitation as delivery.
  return reply(await orders.finalizeIfHeld(order.operation,result.receipt)?'fulfilled':'pending')
}
