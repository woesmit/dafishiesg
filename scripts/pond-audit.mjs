import {paidPonds, reviewedOn} from '../ponds.js';

// Scheduled editorial audit: checks source reachability and opens/updates a GitHub review issue.
// Review contents and prices must be checked by a person before publication.
const ownerRepo=process.env.GITHUB_REPOSITORY||'woesmit/dafishiesg';
const token=process.env.GITHUB_TOKEN;
if(!token)throw Error('GITHUB_TOKEN is required');
const api='https://api.github.com/repos/'+ownerRepo;
const headers={'Authorization':'Bearer '+token,'Accept':'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28','User-Agent':'DaFishieSG-pond-audit'};
async function gh(path,options={}){
 const response=await fetch(api+path,{...options,headers:{...headers,'Content-Type':'application/json',...(options.headers||{})}});
 const payload=await response.json().catch(()=>({}));
 if(!response.ok)throw Error('GitHub API '+response.status+' '+JSON.stringify(payload).slice(0,180));
 return payload;
}
const time=new Intl.DateTimeFormat('en-SG',{timeZone:'Asia/Singapore',day:'2-digit',month:'short',year:'numeric',hour:'numeric',minute:'2-digit',hour12:true}).format(new Date());
const priceUrls=[...new Set(paidPonds.flatMap(p=>p.prices.some(x=>x.origin==='operator')?[p.priceUrl]:[]))];
const sourceChecks=[];
for(const url of priceUrls){
 try{
  const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),15000);
  try{
   const r=await fetch(url,{signal:ctrl.signal,headers:{'User-Agent':'DaFishieSG-Audit/1.0 (+https://github.com/woesmit/dafishiesg)'}});
   sourceChecks.push({url,status:'HTTP '+r.status});
  }finally{clearTimeout(timer)}
 }catch(e){sourceChecks.push({url,status:'Unable to check source automatically (manual follow-up)'});}
}
const date=new Date().toISOString().slice(0,10);
const lines=[
 '### Scheduled DaFishieSG pay-pond review — '+time+' SGT',
 '',
 'This is a **source and editorial review checklist**, not an automatic claim that pricing or reviews were updated. Verify public facts before changing `ponds.js`.',
 '',
 '**Operator source reachability**',
 ...sourceChecks.map(s=>'- '+s.status+' · '+s.url),
 '',
 '**Ponds to check**',
 ...paidPonds.map(p=>{
  const uncertain=p.prices.some(x=>x.origin!=='operator')?' ⚠ third-party or unverified pricing':'';
  const maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.name+', '+p.address);
  return '- [ ] **'+p.name+'**'+uncertain+' — [price source]('+p.priceUrl+') · [public reviews]('+maps+') · [photos]('+p.photoGallery+')';
 }),
 '',
 '**Check specifically:** venue closure/relocation, whether fish (not only prawns) can be caught, session price/rod/duration, current catch/keep policies, permitted bait/lures/hooks, and newer positive/negative first-hand reviews. Do not copy copyrighted reviewer text or scrape Google Maps. Operator pages take precedence for rates; check social feeds for announcements.',
 '',
 '**Publishing:** compare against `ponds.js` (last editorial review '+reviewedOn+'). Only change values after verifying the original source and attach a citation/link in the commit. Update `reviewedOn` only after a full recheck, then confirm Pages deployment. Public review ratings are not automatically refreshed via an API.',
 '',
 'Repository: https://github.com/'+ownerRepo+'/blob/main/ponds.js',
];
const report=lines.join('\n');
const title='DaFishieSG · Pond prices and reviews refresh';
const issues=await gh('/issues?state=open&per_page=100');
const existing=issues.find(x=>!x.pull_request&&x.title===title);
let issue;
if(existing){
 issue=existing;
 await gh('/issues/'+issue.number+'/comments',{method:'POST',body:JSON.stringify({body:report})});
}else{
 issue=await gh('/issues',{method:'POST',body:JSON.stringify({title,body:report,assignees:['woesmit']})});
}
console.log('Audit issue: '+issue.html_url+' · '+date+' · '+paidPonds.length+' venues checked for review');
