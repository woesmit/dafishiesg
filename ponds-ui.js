import {paidPonds,filterPonds,reviewedOn} from './ponds.js?v=20261201-2';
const $=id=>document.getElementById(id);
const escapeHtml=s=>String(s).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const safeUrl=value=>{try{const url=new URL(value,location.href);return url.protocol==='https:'?url.href:'#';}catch{return '#';}};
const mapSearch=p=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(p.name+', '+p.address);
const viewPhotos=p=>p.photoGallery||mapSearch(p);
const reviewsLink=p=>mapSearch(p);
function daysSinceReview(){
 const parts=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Singapore',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
 const part=k=>parts.find(x=>x.type===k)?.value;
 const today=`${part('year')}-${part('month')}-${part('day')}`;
 return Math.max(0,Math.floor((Date.parse(today+'T00:00:00Z')-Date.parse(reviewedOn+'T00:00:00Z'))/86400000));
}

let galleryItems=[],galleryIndex=0;
function renderGallery(p){
 const images=p.images||[];
 const photoPanel=images.length?'<div class="pond-photo-strip">'+images.map((im,i)=>'<button class="pond-photo-tile" type="button" data-photo-index="'+i+'" aria-label="View '+escapeHtml(im.caption)+'"><img src="'+escapeHtml(safeUrl(im.src))+'" alt="'+escapeHtml(im.caption)+'" loading="lazy" referrerpolicy="no-referrer"><span>View photo '+(i+1)+'</span></button>').join('')+'</div>':'<div class="pond-gallery-empty"><span aria-hidden="true">▧</span><p>Photos hosted by the operator or visitors</p></div>';
 return '<div class="pond-photos"><div class="pond-subhead"><h4>Photo gallery</h4><span>Images credited to original publishers</span></div>'+photoPanel+'<a class="pond-text-link" href="'+escapeHtml(safeUrl(viewPhotos(p)))+'" target="_blank" rel="noopener noreferrer">Browse more photos at source ↗</a></div>';
}
function renderCard(p){
 const article=document.createElement('article');article.className='pond-card';
 article.dataset.pondId=p.id;
 const published=p.prices.filter(x=>x.origin==='operator').length;
 const statusText=p.access;
 const prices=p.prices.map(item=>'<div class="pond-fee-row"><div><strong>'+escapeHtml(item.label)+'</strong><small>'+escapeHtml(item.note)+'</small></div><div class="pond-fee-right"><strong>'+escapeHtml(item.amount)+'</strong><small>'+(item.origin==='operator'?'Operator-published':item.origin==='third-party'?'Third-party report; unconfirmed':'Rate unverified')+'</small></div></div>').join('');
 const guidance=p.guidance.map(x=>'<li>'+escapeHtml(x)+'</li>').join('');
 const extraLabel=p.prices.some(x=>x.origin!=='operator')?'Some rates require confirmation':'Rates shown from operator publications';
 article.innerHTML='<div class="pond-card-header"><div class="pond-card-label">'+escapeHtml(p.category)+' · '+escapeHtml(p.region)+'</div><span class="pond-status'+(p.access==='Operator-listed'?' is-confirmed':' is-caution')+'">'+escapeHtml(statusText)+'</span></div>'+
 '<h3>'+escapeHtml(p.name)+'</h3>'+
 '<p class="pond-description">'+escapeHtml(p.headline)+'</p>'+
 '<p class="pond-location"><strong>Location</strong> '+escapeHtml(p.address)+'</p>'+
 '<div class="pond-actions"><a href="'+escapeHtml(safeUrl(mapSearch(p)))+'" target="_blank" rel="noopener noreferrer">Directions ↗</a><a href="'+escapeHtml(safeUrl(p.website))+'" target="_blank" rel="noopener noreferrer">Operator / listing ↗</a>'+(p.phone?'<a href="tel:'+escapeHtml(p.phone.replace(/[^+\d]/g,''))+'">Call venue</a>':'')+'</div>'+
 renderGallery(p)+
 '<div class="pond-rates"><div class="pond-subhead"><h4>Fishing prices</h4><span>'+escapeHtml(extraLabel)+'</span></div>'+prices+'<div class="pond-rate-foot">Editorial review '+escapeHtml(reviewedOn)+(daysSinceReview()>30?' · More than 30 days old: recheck current rates':'')+' · Prices are indicative, may differ for online bookings / holidays, and are not live quotes. <a href="'+escapeHtml(safeUrl(p.priceUrl))+'" target="_blank" rel="noopener noreferrer">Price source ↗</a></div></div>'+
 '<div class="pond-extra"><details><summary>Guidelines & useful tips</summary><ul>'+guidance+'</ul></details><details><summary>Public reviews · highlights & cautions</summary><div class="pond-review"><p><strong>Reported positives:</strong> '+escapeHtml(p.reviewPositive)+'</p><p><strong>Things to check:</strong> '+escapeHtml(p.reviewCaution)+'</p><p><small>Editorial review checked '+escapeHtml(reviewedOn)+'; summaries are not live, scored ratings.</small></p><a href="'+escapeHtml(safeUrl(p.reviewEvidence))+'" target="_blank" rel="noopener noreferrer">Feedback evidence ↗</a> · <a href="'+escapeHtml(safeUrl(reviewsLink(p)))+'" target="_blank" rel="noopener noreferrer">Latest public reviews on Maps ↗</a></div></details></div>';
 article.querySelectorAll('[data-photo-index]').forEach(button=>button.addEventListener('click',()=>{if(button.classList.contains('photo-missing')){window.open(viewPhotos(p),'_blank','noopener,noreferrer');return;}showGallery(p,Number(button.dataset.photoIndex));}));
 article.querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{const holder=img.closest('button');if(holder){holder.classList.add('photo-missing');img.style.display='none';const label=holder.querySelector('span');if(label)label.textContent='Open publisher gallery';}}));
 return article;
}
function render(){
 const updated=document.querySelector('.pond-updated');
 if(updated)updated.textContent=daysSinceReview()>30?'Editorial review '+reviewedOn+' · Review due':'Editorial review · '+reviewedOn;
 const matches=filterPonds(paidPonds,{query:$('pond-search').value,type:$('pond-type').value});
 $('pond-count').textContent=matches.length+' venue'+(matches.length===1?'':'s')+' shown';
 $('pond-cards').replaceChildren();
 if(!matches.length){const p=document.createElement('p');p.className='pond-no-results';p.textContent='No matching ponds. Try another search or filter.';$('pond-cards').append(p);}
 matches.forEach(p=>$('pond-cards').append(renderCard(p)));
}
function showGallery(p,index){
 galleryItems=p.images||[];galleryIndex=index;
 if(!galleryItems.length)return;
 const dialog=$('pond-gallery-dialog');updateGallery(p);dialog.dataset.pond=p.id;
 if(!dialog.open)dialog.showModal();
}
function updateGallery(p){
 const g=galleryItems[galleryIndex];if(!g)return;
 const image=$('pond-gallery-image');image.src=safeUrl(g.src);image.alt=g.caption;
 $('pond-gallery-caption').textContent=(galleryIndex+1)+' / '+galleryItems.length+' · '+g.caption;
 $('pond-gallery-credit').textContent='Photo: '+g.credit;
 $('pond-gallery-credit').href=safeUrl(g.creditUrl);
 $('pond-gallery-prev').disabled=galleryIndex===0;
 $('pond-gallery-next').disabled=galleryIndex===galleryItems.length-1;
}
for(const id of ['pond-search','pond-type'])$(id).addEventListener(id==='pond-search'?'input':'change',render);
$('pond-reset').addEventListener('click',()=>{$('pond-search').value='';$('pond-type').value='';render();});
$('pond-gallery-close').addEventListener('click',()=>$('pond-gallery-dialog').close());
$('pond-gallery-prev').addEventListener('click',()=>{const p=paidPonds.find(x=>x.id===$('pond-gallery-dialog').dataset.pond);if(p&&galleryIndex>0){galleryIndex--;updateGallery(p);}});
$('pond-gallery-next').addEventListener('click',()=>{const p=paidPonds.find(x=>x.id===$('pond-gallery-dialog').dataset.pond);if(p&&galleryIndex<galleryItems.length-1){galleryIndex++;updateGallery(p);}});
$('pond-gallery-dialog').addEventListener('click',event=>{if(event.target===$('pond-gallery-dialog'))event.target.close();});
render();
document.addEventListener('visibilitychange',()=>{if(!document.hidden)render();});
