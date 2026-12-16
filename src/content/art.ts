
export const commissions={
 title:'Commissions',
 email:'ruutulian@gmail.com',
 form:'/commission/',
 requestTitle:'Commission request',
 requestIntro:'Pick a category and fill out the form. It opens a draft in your email app so you can look it over and hit send. If I can take it, I’ll reply.',
 intro:'I draw characters and emotes, make Live2D models and take on small Discord projects.',
 info:[
  ['Pricing','Prices are in USD and are starting prices. I’ll give you a quote once I’ve seen the details and any extras.'],
  ['Availability','I can’t take every request. It comes down to my schedule, how big the job is and whether it sounds fun.'],
  ['Timing','Turnaround times are estimates. Big projects or a long queue will stretch them.'],
  ['Art requests','Send references, and tell me the pose, expression, outfit and style you want.'],
  ['Technical requests','Tell me about your files or server, what you want it to do and how you’ll use it. Don’t send passwords, bot tokens or API keys.'],
 ]
}
export const statuses={
 open:'Open',selective:'Open · Selective',very:'Open · Very Selective',inquire:'Inquire',closed:'Closed'
} as const
type Status=keyof typeof statuses
export const categories={
 illustrations:'Illustration',designs:'Character design',
 vtuber:'VTuber services',emotes:'Emotes',discord:'Discord services'
}
export type Category=keyof typeof categories
export const categoryForms:Partial<Record<Category,string>>={}
export const categoryNotes:Partial<Record<Category,string>>={
 designs:'Chibi refs are for existing designs. Mini OC refs and full character designs are separate.',
 vtuber:'Model art, PSD cleanup and rigging are priced separately unless your quote says otherwise.',
 emotes:'Chibi-style emotes for Twitch, Discord, YouTube and anywhere else that takes them.',
 discord:'I take small Discord jobs. Tell me what you want changed on your server or what your bot should do, and I’ll give you a price.'
}
type Amount=number|{percent:number}|{low:number,high:number}|{from:number}
type Cell=Amount|string
export interface Rates {caption:string, columns:string[], rows:[string,...Cell[]][]}
function rates(caption:string,rows:Rates['rows'],columns=['Type','Starting price']):Rates{
 return {caption,rows,columns}
}
const usd=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0})
export function formatPrice(value:Cell):string{
 if(typeof value==='string')return value
 if(typeof value==='number')return usd.format(value)
 if('percent' in value)return value.percent+'% of base price'
 if('from' in value)return usd.format(value.from)+'+'
 return usd.format(value.low)+'–'+usd.format(value.high)
}
export interface Service{
 id:string
 title:string
 category:Category
 status:Status
 description?:string
 base?:Amount
 tables?:Rates[]
 includes?:string
 excludes?:string
 turnaround?:string
 notes?:string[]
 form?:string
}
export function startingPrice(item:Service){
 if(item.base!==undefined)return formatPrice(item.base)
 const amounts=item.tables?.[0]?.rows.flatMap(row=>row.filter((c):c is number=>typeof c==='number'))??[]
 return amounts.length?formatPrice(Math.min(...amounts)):item.status==='closed'?'Unavailable':'Custom quote'
}
// Review proposed new prices, statuses and inclusions here. Bot minimum is confirmed.
// Unspecified statuses use Inquire. Never apply an additional markup.
export const services:Service[]=[
 {id:'illustrations',title:'Illustrations',category:'illustrations',status:'selective',
  description:'I draw OCs, fandom characters and other character pieces, anywhere from loose sketches to full renders. Complicated requests get their own quote.',
  tables:[rates('Illustration prices',[
   ['Chibi',20,30,50,90],['Headshot',25,40,65,105],['Bust',40,55,90,150],['Full body',50,75,120,200]
  ],['Type','Sketch','Lines','Flats','Full color'])]},
 {id:'character-design',title:'Character design',category:'designs',status:'very',
  description:'I design your character in one front-facing pose with flat colors and light rendering. You get a transparent PNG. Design notes and palette swatches are available if you ask.',
  turnaround:'About one month, depending on my queue and design complexity.',
  tables:[rates('Base designs',[['Full body',250],['Chibi',100]]),
   rates('Design variations',[['Additional outfit',{percent:50}],['Alternate hairstyle',{percent:30}]],['Add-on','Per variation'])]},
 {id:'chibi-reference',title:'Chibi reference sheet',category:'designs',status:'inquire',base:120},
 {id:'mini-reference',title:'Mini OC reference',category:'designs',status:'open',base:15},
 {id:'chibibits',title:'Chibibits',category:'illustrations',status:'open',base:25,
  description:'Tiny chibis! I simplify the outfit but keep the small details that make your OC look like your OC.'},
 {id:'squibbles',title:'Squibbles',category:'illustrations',status:'selective',base:190},
 {id:'scuffies',title:'VTuber Scuffies',category:'vtuber',status:'open',
  description:'VTuber models that look like I drew them in crayon. The scribbles are intentional! Complicated requests get a custom quote.',
  tables:[rates('Scuffies',[['Model art only',75],['Model art and basic rigging',200]])]},
 {id:'model-art',title:'VTuber model art',category:'vtuber',status:'very',
  description:'Character art made for Live2D. Complicated designs, extra parts or odd requirements get a custom quote. Rigging is separate.',
  tables:[rates('Model prices',[['Chibi',440],['Half body',625],['Full body',750]]),
   rates('Model add-ons',[['Prop',125],['Extra outfit',375],['Extra hairstyle',125],['Alternative arm',65],['Expression',{low:25,high:65}]],['Add-on','Price each'])]},
 {id:'rigging',title:'VTuber rigging',category:'vtuber',status:'selective',
  description:'Live2D rigging for model art that’s ready to go. Pick a tier based on how much movement, tracking, expressions and physics you want.',
  notes:['Final price depends on the model and features. PSD cleanup and new artwork are quoted separately.'],
  tables:[rates('Rigging tiers',[['Half body',1000,1625],['Full body',1250,1875],['Chibi full body',625,1250]],['Type','Simple','Complex']),
   rates('Features by tier',[
   ['Body augment','No','Yes'],['Body lean (Y)','No','Yes'],['Body XYZ','Yes','Yes'],
   ['Expressions','3','10'],['Eye parallax','No','Yes'],['Eye physics','Simple','Complex'],
   ['Wide / narrow eyes','No','Yes'],['Head augment','No','Yes'],['Head XYZ','Yes','Yes'],
   ['Mouth AIUEO','No','Yes'],['Foot / step movement (full body only)','No','Yes'],
   ['Hand movement','Simple','Complex'],['Idle movement','No','Yes'],
   ['Accessory physics','Simple','Complex'],['Collision detection','Simple','Complex'],
   ['Hair physics','Simple','Complex'],['VBridger','No','Yes']
  ],['Feature','Simple','Complex']),
   rates('Rigging add-ons',[['Additional emote or expression · each',15],['Alternate hairstyle · per style',125],['Alternate outfit · per outfit',375],['Animal ears & tail',100],['Complex emote or expression · each',40],['Pet or companion · each',190]],['Add-on','Price'])]},
 {id:'psd',title:'VTuber PSD cleanup',category:'vtuber',status:'open',
  description:'If your model art is mostly cut up already, I can tidy the PSD for Live2D. I price it by layer count.',
  tables:[rates('PSD cleanup by layer count',[
   ['Up to 40 layers',10],
   ['41–80 layers',20],
   ['81–150 layers',35],
   ['151–250 layers',50],
   ['251+ layers','Custom quote']
  ],['Layer count','Price'])],
  includes:'Consistent layer and folder names, a sensible hierarchy, left and right labels, groups for face, hair, body, clothes and accessories, line art above its base colors, clipping mask checks and a pass for duplicate layers.',
  excludes:'Major edits, missing or hidden parts, redesigns, extra expressions or outfits and rigging. Those get a separate quote.',
  notes:['I keep your original PSD untouched, don’t change how the model looks and keep the parts rigging needs separate. I check any layer that might matter before removing it.',
  'Send the original layered PSD, confirm I’m allowed to edit it, and tell me your workflow, naming preferences and any known problems. Files with 251+ layers get a look and an individual quote.']},
 {id:'static',title:'Static emotes',category:'emotes',status:'very',
  description:'Transparent PNG files.',turnaround:'About one month, depending on my queue.',
  tables:[rates('Static emotes',[['1',25],['3',70],['6',140]],['Quantity','Bundle price'])]},
 {id:'animated',title:'Animated emotes',category:'emotes',status:'very',
  description:'GIF or WebM files depending on the intended use.',turnaround:'About two months, depending on my queue.',
  tables:[rates('Animated emotes',[['1',50],['3',140],['6',275]],['Quantity','Bundle price'])]},
 {id:'consultation',title:'Server consultation',category:'discord',status:'inquire',base:25,
  description:'Advice and planning for channels, roles, permissions, onboarding, navigation, moderation tools, forums, bots and workflows. Doing the actual setup is separate.'},
 {id:'cleanup',title:'Existing server cleanup',category:'discord',status:'inquire',base:75,
  description:'We agree on scope first, then I reorganize channels, categories, names, roles, permissions, forums or onboarding and go over your existing bots. Anything I delete needs the owner’s okay.'},
 {id:'setup',title:'Discord server setup',category:'discord',status:'selective',
  tables:[rates('Setup packages',[['Basic',100],['Advanced community setup',175]])],
  notes:['Basic is for smaller communities: channels, categories, roles, permissions, welcome and rules areas, onboarding and setting up any existing bots that fit.',
  'Advanced can add complex roles and permissions, forums, staff channels, onboarding flows, moderation bots, resource channels and anything specific to your server.'],
  excludes:'Custom bots, premium bot subscriptions and third-party costs.'},
 {id:'restructure',title:'Advanced server restructuring',category:'discord',status:'inquire',description:'We look over your current server and agree on what needs to change.'},
 {id:'management',title:'Ongoing server management',category:'discord',status:'inquire',
  description:'Maintenance, channels, roles, permission fixes, bot configuration, updates, workflow tweaks, documentation and tech support, all by separate agreement.',
  notes:['We agree on responsibilities, availability, scope and price up front. Daily moderation, settling disputes, hosting events and round-the-clock support aren’t included unless we say so.']},
 {id:'bot',title:'Simple Discord community bot',category:'discord',status:'selective',base:200,
  description:'I build a bot for one specific job. We talk through what it needs to do before I take it on.',
  includes:'Up to three simple commands or similar small features, basic configuration, error handling, setup instructions and the project files.',
  notes:['Things I can build: slash commands, greetings, roles, basic verification, info commands, announcements, logging, reminders, utilities, directories, submissions or light automation. Pick a few. The starting price doesn’t cover all of them.',
  'Saved data, outside APIs, complicated permissions or heavy automation can go past the base price.',
  'We talk about hosting before I accept. You pay for ongoing costs unless we agree otherwise. Hosting, databases, premium APIs, domains, ongoing development, monitoring, maintenance and unlimited support aren’t included. Keep your credentials to yourself.']},
 {id:'advanced-bot',title:'Advanced bot development',category:'discord',status:'closed',
  description:'I’m not taking large RPG or ARPG bots, economy or inventory systems, automated combat, extensive character management, dashboards, website and bot combos, multi-server services, commercial SaaS, third-party integrations or large migrations.'}
]
export function openServices(){
 return services.filter(item=>item.status!=='closed')
}
export function findService(id:string){
 return services.find(item=>item.id===id)
}
