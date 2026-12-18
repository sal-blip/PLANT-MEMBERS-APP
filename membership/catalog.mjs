// Offline handoff. No network requests, credentials, billing changes or activation.
import {draft,mapPlans} from './mapping.mjs'
import {readFileSync} from 'node:fs'
import {pathToFileURL} from 'node:url'
const variable=key=>'VITE_PLAN_CLUB_'+key.replaceAll('-','_').toUpperCase()
export function worksheet(){
  const lines=['Proposed product,Offer key,Audience,Billing,USD due,USD renewal,ID variable,Club checkout']
  for(const o of draft.offerings){
    const term={year:'Annual',month:'Monthly',lifetime:'Lifetime (once)'}[o.term]
    lines.push(['House Plant Club '+o.tier,o.key,o.offer==='founders'?'Founders':'New members after launch',
      term,(o.cents/100).toFixed(2),o.renewalCents==null?'None':(o.renewalCents/100).toFixed(2),
      variable(o.key),o.key==='silver-founders'?'Preview only (live payment)':'Closed'].join(','))
  }
  return lines.join('\n')+'\n'
}

export function compile({catalog,bindings}){
  if(!Array.isArray(bindings)||!bindings.length)throw Error('No verified bindings')
  const clubPrices=mapPlans(bindings,catalog)
  const variables={}
  for(const {planId,key} of bindings){
    const row=catalog.find(p=>p.planId===planId)
    if(!/^plan_[a-zA-Z0-9]+$/.test(planId)||row.provider!=='whop'||row.access!==true||
       row.kind!==(row.term==='lifetime'?'lifetime':'subscription'))throw Error('Check provider and access type')
    variables[variable(key)]=planId
  }
  return {clubPrices,variables,enrollment:{phase:'closed',approved:[]}}
}
if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  if(!process.argv[2])process.stdout.write(worksheet())
  else console.log(JSON.stringify(compile(JSON.parse(readFileSync(process.argv[2],'utf8'))),null,2))
}
