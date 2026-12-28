// Private adapter only. Never include a Whop secret in a browser build.
// A server must persist and uniquely bind an opaque checkout intent to the
// verified member + SKU + request_id before authorizing any checkout.
export async function sandboxCheckout({secret, intent, pack, request, actor},send=fetch) {
  if (!secret || actor?.verified!==true || actor.app!=='erBlBx' || actor.environment!=='sandbox' ||
      !actor.member || !intent?.id || intent.member!==actor.member || !intent.request_id ||
      !pack?.sku || !pack.plan || !pack.merchant || pack.environment!=='sandbox' ||
      intent.request_id!==request?.request_id || intent.sku!==pack.sku || request.sku!==pack.sku ||
      intent.plan!==pack.plan || intent.cents!==pack.cents || intent.points!==pack.points ||
      !Number.isSafeInteger(pack.cents) || request.expected_cents!==pack.cents || pack.cents<=0 ||
      !Number.isSafeInteger(pack.points) || pack.points<=0) throw Error('Checkout unavailable')
  const res=await send('https://sandbox-api.whop.com/api/v1/checkout_configurations',{
    method:'POST',redirect:'error',signal:AbortSignal.timeout(10000),
    headers:{Authorization:'Bearer '+secret,'Content-Type':'application/json'},
    body:JSON.stringify({account_id:pack.merchant,variant_id:pack.plan,mode:'payment',
      metadata:{club_points_intent:intent.id},
      redirect_url:'https://preview-erblbx.overskill.app/members/rewards'})
  })
  if(!res.ok)throw Error('Checkout unavailable')
  const cfg=await res.json(),v=cfg.variant
  if(!cfg.id || cfg.account_id!==pack.merchant || cfg.mode!=='payment' ||
      cfg.metadata?.club_points_intent!==intent.id || v?.id!==pack.plan ||
      v.billing_type!=='one_time'||v.currency!=='usd'||v.renewal_price!==0||v.trial_period_days ||
      !Number.isFinite(v.initial_price)||Math.round(v.initial_price*100)!==pack.cents)throw Error('Invalid pack')
  const url=new URL(cfg.purchase_url)
  if(!['https://whop.com','https://sandbox.whop.com'].includes(url.origin) || url.username || url.password ||
     !url.pathname.startsWith('/checkout/'))throw Error('Invalid checkout URL')
  // Caller must persist the configuration ID with the intent before returning
  // the URL. Reuse the stored checkout on retry. Never fund from this response.
  return {configuration:cfg.id,body:{member:actor.member,sku:pack.sku,request_id:intent.request_id,url:url.href}}
}
