// Paid fishing-pond directory — separate from legal PUB/NParks open-water fishing zones.
// Editorial data checked 2026-12-01. Operator-reported rates and third-party reports are distinguished.
// No inferred catch rates, no fabricated reviews, and no implied automatic price updates.
export const reviewedOn='2026-12-01';
export const paidPonds=[
{
 id:'dbest',name:"D’Best Fishing",region:'East',area:'Pasir Ris',address:'90 Pasir Ris Central (Pasir Ris Town Park), Singapore 519635',category:'Saltwater fishing',type:'saltwater',access:'Operator-listed',phone:'+65 6583 9030',website:'https://dbestfishing.com.sg/',priceUrl:'https://dbestfishing.com.sg/pricing/',photoGallery:'https://dbestfishing.com.sg/ponds/',reviewSource:'https://dbestfishing.com.sg/pricing/',
 headline:'Several saltwater ponds: main, pro, catch-and-release premium, and beginner-friendly pay-per-catch.',
 prices:[
  {label:'Main Pond · day Mon–Fri',amount:'S$66 / session',origin:'operator',note:'7am–2pm or 2:30–8:30pm'},
  {label:'Main Pond · daytime weekend',amount:'S$77 / session',origin:'operator',note:'Saturday/Sunday day sessions; check public holidays'},
  {label:'Main Pond · night',amount:'S$61–66 / session',origin:'operator',note:'9pm–6am; depends on day'},
  {label:'Pro Pond',amount:'S$70 / 3h; S$120 / 6h',origin:'operator',note:'Additional hour S$30; minimum 2h'},
  {label:'Premium · catch-and-release',amount:'S$100 / 3h',origin:'operator',note:'Advance booking; some sessions require a 5-rod minimum'},
  {label:'Sure Catch',amount:'S$20–38 / first fish',origin:'operator',note:'Depends on fish type; subsequent catch fees vary'}
 ],
 guidance:['Ask which pond matches your tackle, skill and catch-and-keep preference.','Premium Pond is catch-and-release; advance booking required.','Pond fees, permitted hooks/bait and any fish-cleaning charges differ by product. Check at the counter.'],
 reviewPositive:'Public comments on the operator’s site praise patient guidance for beginners and the family-friendly Sure Catch experience.',
 reviewCaution:'Other reviewers mention increasing fees and occasional cleanliness concerns; these are historical comments, not a current inspection.',
 reviewEvidence:'https://dbestfishing.com.sg/pricing/',
 images:[
  {src:'https://ccpl.ninjaos.com/media/ckfinder/images/about.png',caption:'Catches featured by D’Best',credit:'D’Best operator website',creditUrl:'https://dbestfishing.com.sg/'},
  {src:'https://www.littledayout.com/wp-content/uploads/pasir-ris-town-park-05.jpg',caption:'Pay-pond signage and waterfront',credit:'Little Day Out',creditUrl:'https://www.littledayout.com/pasir-ris-town-park-fishing-ponds/'},
  {src:'https://www.littledayout.com/wp-content/uploads/pasir-ris-town-park-14.jpg',caption:'Fishing-deck view',credit:'Little Day Out',creditUrl:'https://www.littledayout.com/pasir-ris-town-park-fishing-ponds/'}
 ]
},
{
 id:'fish-pasir-ris',name:'Fish @ Pasir Ris',region:'East',area:'Pasir Ris',address:'125 Pasir Ris Road (Tee Side Chalet), Singapore 519121',category:'Freshwater fish + family',type:'freshwater',access:'Operator-listed',phone:'+65 9008 0201',website:'https://funatfish.com/',priceUrl:'https://funatfish.com/',photoGallery:'https://funatfish.com/wp-content/uploads/2025/04/Pasir-Ris-Outlet-Photo.pdf',reviewSource:'https://funatfish.com/',
 headline:'Wild Soon Hock fish pond, family longkang fishing, and optional prawning activities.',
 prices:[
  {label:'Soon Hock fish pond · 1h',amount:'S$22 / rod',origin:'operator',note:'Also 2h S$34; 3h S$44'},
  {label:'Longkang fishing · 1h',amount:'S$23',origin:'operator',note:'2h S$29; ask about container charges'},
  {label:'Student/NSF Soon Hock rate',amount:'S$14 / hour',origin:'operator',note:'Check eligibility before payment'}
 ],
 guidance:['Open hours advertised as 9am–6am; confirm specific fish-pond availability.','Family-friendly, fully sheltered venue with other non-fish activities.','Operator says own bait is not allowed for its prawning areas; confirm fish-pond bait and lure rules separately.','Published prices allow a switch between Soon Hock and freshwater prawn pond; ask how this applies to your session.'],
 reviewPositive:'Public listings highlight a sheltered, family-friendly setting; the operator publishes an outlet photo gallery.',
 reviewCaution:'Most online reviews refer to prawning, not specifically the fish pond. Do not interpret overall ratings as catch-success ratings.',
 reviewEvidence:'https://funatfish.com/',
 images:[],
},
{
 id:'hook-me-up',name:'Hook Me Up Fishing Paradise',region:'North-East',area:'Punggol',address:'11 Northshore Drive (Marina Country Club), Singapore 828670',category:'Saltwater fishing',type:'saltwater',access:'Public listing; verify',phone:'+65 8817 0355',website:'https://www.facebook.com/hookmeup.fishing.paradise/',priceUrl:'https://baktao.blogspot.com/2024/08/singapore-fishing-paypond-locations.html',photoGallery:'https://www.google.com/maps/search/?api=1&query=Hook%20Me%20Up%20Fishing%20Paradise%20Singapore',reviewSource:'https://baktao.blogspot.com/2024/06/hook-me-up-fishing-pond-at-marina.html',
 headline:'24-hour session-based saltwater pay pond at Marina Country Club; reported to allow lure fishing.',
 prices:[
  {label:'Reported · 1h / 2h',amount:'S$30 / S$50',origin:'third-party',note:'August 2026 public guide, NOT operator-confirmed'},
  {label:'Reported · 3h / 4h',amount:'S$70 / S$80',origin:'third-party',note:'Call for current rates and promotions'}
 ],
 guidance:['Operator contact and operating hours appear in current local listings; call first.','Confirm whether lure fishing, bait, fish-release timetable and catch retention are allowed for your chosen session.','Older promotions offering extra fishing time should not be assumed to remain valid.'],
 reviewPositive:'Local listings and angler videos describe a friendly pond experience and use of both bait and lures.',
 reviewCaution:'Published catch-rate experiences vary, including trips without bites; a stocked pond is not a guaranteed catch.',
 reviewEvidence:'https://www.youtube.com/watch?v=YZ5CT8waC98',
 images:[]
},

{
 id:'gills-sembawang',name:'Gills Fishing (Sembawang)',region:'North',area:'Sembawang',address:'43 Admiralty Road West (outside SAF Yacht Club), Singapore 759962',category:'Saltwater fishing + prawning',type:'saltwater',access:'Public listing; verify',phone:'+65 9121 7577',website:'https://www.facebook.com/gills.fishing',priceUrl:'https://baktao.blogspot.com/2024/08/singapore-fishing-paypond-locations.html',photoGallery:'https://www.google.com/maps/search/?api=1&query=Gills%20Fishing%2043%20Admiralty%20Road%20West%20Singapore',reviewSource:'https://www.google.com/maps/search/?api=1&query=Gills%20Fishing%20Sembawang',
 headline:'Sembawang pay pond with fishing and prawning listings. Confirm the active fish pond and session policy before arriving.',
 prices:[{label:'Fishing session',amount:'Call for latest rate',origin:'unknown',note:'No reliable current rate for the Sembawang site verified from the operator'}],
 guidance:['Check the Sembawang address carefully: older Gills material refers to a different former Punggol site.','Confirm current fishing hours, pond type, bait/lure restrictions and whether rod rental is available.','Review fish release announcements directly with the local operator.'],
 reviewPositive:'Public listings describe a casual, no-frills fishing and prawning setting.',
 reviewCaution:'Angler reports vary on catch rates and service; fishing costs and access are not operator-verified here.',
 reviewEvidence:'https://www.google.com/maps/search/?api=1&query=Gills%20Fishing%2043%20Admiralty%20Road%20West',
 images:[]
},
{
 id:'aunty-pond',name:"Auntie’s Pond (Neo Tiew)",region:'North',area:'Kranji / Lim Chu Kang',address:'291 Neo Tiew Crescent, Singapore 718903',category:'Saltwater pay pond',type:'saltwater',access:'Access/rates to confirm',phone:'+65 6792 1318',website:'https://baktao.blogspot.com/2024/08/singapore-fishing-paypond-locations.html',priceUrl:'https://baktao.blogspot.com/2024/08/singapore-fishing-paypond-locations.html',photoGallery:'https://www.lemon8-app.com/@ayie.lostarz/7597140862123917844?region=sg',reviewSource:'https://www.lemon8-app.com/@ayie.lostarz/7597140862123917844?region=sg',
 headline:'Private-style pay pond in Neo Tiew; confirm whether visitor access is open to non-members.',
 prices:[{label:'Fishing session',amount:'Call for latest rate',origin:'unknown',note:'No reliable current public operator price verified; old rates excluded'}],
 guidance:['Some public accounts describe gated/private access; confirm entry rules and booking before travelling.','Ask for the latest rod rate, bait, gear requirements and catch rules.','A 2016 guide quoted a historical rate, deliberately not shown as today’s price.'],
 reviewPositive:'Angler accounts describe a quieter, social fishing setting with roomy casting positions.',
 reviewCaution:'Prices, entry restrictions and session availability are not reliably confirmed in current operator material.',
 reviewEvidence:'https://baktao.blogspot.com/2016/04/8-reasons-why-aunty-pond-at-neo-tiew.html',
 images:[]
},
{
 id:'fish-woodleigh',name:'Fish @ Woodleigh · Longkang',region:'Central',area:'Woodleigh',address:'48 Woodleigh Park (PUB Recreation Club), Singapore 357844',category:'Children’s longkang',type:'family',access:'Operator-listed',phone:'+65 9628 6265',website:'https://funatfish.com/',priceUrl:'https://funatfish.com/',photoGallery:'https://funatfish.com/#Photo-Gallery',reviewSource:'https://funatfish.com/',
 headline:'Sheltered longkang-fishing experience for children; other ponds focus on prawns, not rod-and-reel game fish.',
 prices:[
  {label:'Children’s longkang fishing',amount:'S$23 / 1h; S$29 / 2h',origin:'operator',note:'Small tank S$3 to buy (or S$2 rental) according to operator'}
 ],
 guidance:['This listing is for family/children’s fishing, not a typical lure pond.','Ask about acceptable tools, supervision and what can be brought home.','Located within the PUB Recreation Club site; operator lists 9am–6am for its outlets.'],
 reviewPositive:'High public ratings are associated with sheltered facilities and family activities.',
 reviewCaution:'Most published feedback is about prawning and hospitality rather than fish-catching conditions.',
 reviewEvidence:'https://funatfish.com/',
 images:[]
},
{
 id:'riviera',name:'Riviera Prawning · Soon Hock option',region:'North-East',area:'Punggol',address:'60 Punggol East #01-11, Singapore 828825',category:'Prawning + fish enquiry',type:'mixed',access:'Fish option unconfirmed',phone:'+65 8923 7835',website:'https://www.google.com/maps/search/?api=1&query=Riviera%20Prawning%2060%20Punggol%20East',priceUrl:'https://www.google.com/maps/search/?api=1&query=Riviera%20Prawning%2060%20Punggol%20East',photoGallery:'https://www.google.com/maps/search/?api=1&query=Riviera%20Prawning%2060%20Punggol%20East',reviewSource:'https://www.google.com/maps/search/?api=1&query=Riviera%20Prawning%2060%20Punggol%20East',
 headline:'Primarily a prawning venue; a Soon Hock fish option has appeared in public feedback, but present availability requires confirmation.',
 prices:[{label:'Dedicated fish pond',amount:'Not publicly confirmed',origin:'unknown',note:'Ask whether Soon Hock fishing is currently operating and at what price'}],
 guidance:['Do not travel here solely for fish fishing until the operator confirms a fish-specific session.','Prawning prices do not establish what a fish-pond session costs.','Check any catch-and-keep, equipment and hook policies with staff.'],
 reviewPositive:'Public feedback highlights a quieter recreational atmosphere and a sheltered setting.',
 reviewCaution:'Some visitor feedback questions fish availability; confirm the fish option before visiting.',
 reviewEvidence:'https://www.google.com/maps/search/?api=1&query=Riviera%20Prawning%2060%20Punggol%20East',
 images:[{src:'https://cdn.prod.website-files.com/66e01067fec39de8a1dc758b/698bfe254a2d23bf7c4f097b_riviera%20prawning.png',caption:'Riviera covered pond (prawning venue)',credit:'GetGo editorial photo',creditUrl:'https://www.getgo.sg/blog/prawning-in-singapore'}]
}
];
export function filterPonds(items,{query='',type=''}={}) {
 const q=query.trim().toLowerCase();
 return items.filter(p=>(!type||p.type===type)&&(!q||[p.name,p.area,p.region,p.address,p.category,p.headline].join(' ').toLowerCase().includes(q)));
}
