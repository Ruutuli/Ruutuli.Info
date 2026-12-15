import type {GalleryKey} from './gallery'

export const commissions={
 title:'Art, Commissions & Services',
 email:'ruutulian@gmail.com',
 form:'/commission/',
 requestTitle:'Commission request',
 requestIntro:'Choose a category and fill out the form. It’ll open a draft in your email app for you to review and send. I’ll reply if I can take your commission.',
 intro:[
  'I draw characters and emotes, make Live2D models and take on small Discord projects.',
  'Check what’s open and read through the prices and commission info before you send a request.'
 ],
 info:[
  ['Pricing','Prices are in USD and start at the amounts listed unless I’ve noted otherwise. I’ll quote you after I’ve looked over the details and any extras.'],
  ['Availability','I can’t take every request. It depends on my schedule, how much work is involved and whether I’m interested in the project.'],
  ['Timing','Turnaround times are estimates. Larger projects and a longer queue can add time.'],
  ['Art requests','Please include references, poses, expressions, outfits and the style you have in mind.'],
  ['Technical requests','Describe your files or server, what you’d like it to do and how you’ll use it. Please keep passwords, bot tokens and API keys private.'],
  ['Terms','By requesting a commission you agree to the Terms of Service covering payment through VGen, revisions, refunds, delivery and usage rights.']
 ]
}
export const statuses={
 open:'Open',selective:'Open · Selective',very:'Open · Very Selective',inquire:'Inquire',closed:'Closed'
} as const
type Status=keyof typeof statuses
export const categories={
 illustrations:'Illustration',designs:'Character design',specialty:'Specialty art',
 vtuber:'VTuber services',emotes:'Emotes',discord:'Discord services'
}
export type Category=keyof typeof categories
export const categoryForms:Partial<Record<Category,string>>={}
export const categoryNotes:Partial<Record<Category,string>>={
 designs:'Chibi refs are for existing designs. Mini OC refs and full character design are separate services.',
 vtuber:'Model art, PSD organization, cutting and rigging are separate services unless your quote explicitly combines them.',
 emotes:'Chibi-style emotes for Twitch, Discord, YouTube and other compatible platforms.',
 discord:'I’m taking small Discord jobs. Tell me what you want changed on your server or what your bot needs to do so I can give you a price.'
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
 gallery?:GalleryKey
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
 {id:'illustrations',gallery:'illustrations',title:'Illustrations',category:'illustrations',status:'selective',
  description:'I draw OCs, fandom characters and other character-focused pieces, from loose sketches to full renders. Complex requests may need an individual quote.',
  tables:[rates('Illustration prices',[
   ['Chibi',20,30,50,90],['Headshot',25,40,65,105],['Bust',40,55,90,150],['Full body',50,75,120,200]
  ],['Type','Sketch','Lines','Flats','Full color'])]},
 {id:'character-design',title:'Character design',category:'designs',status:'very',
  description:'I’ll design your character in one front-facing pose with flat colors and light rendering. You’ll receive a standalone transparent PNG. Ask for design notes and palette swatches if you’d like them included.',
  turnaround:'About one month, depending on my queue and design complexity.',
  tables:[rates('Base designs',[['Full body',250],['Chibi',100]]),
   rates('Design variations',[['Additional outfit',{percent:50}],['Alternate hairstyle',{percent:30}]],['Add-on','Per variation'])]},
 {id:'full-reference',gallery:'vtref',title:'Full body reference sheet',category:'designs',status:'closed',base:300},
 {id:'chibi-reference',title:'Chibi reference sheet',category:'designs',status:'inquire',base:120,gallery:'refs'},
 {id:'mini-reference',title:'Mini OC reference',category:'designs',status:'open',base:15,gallery:'designs'},
 {id:'chibibits',title:'Chibibits',category:'illustrations',status:'open',base:25,gallery:'bits',
  description:'Tiny chibis! I simplify the outfit and keep the little details that make your OC look like them.'},
 {id:'squibbles',title:'Squibbles',category:'illustrations',status:'selective',base:190,gallery:'squibbles'},
 {id:'needs',title:'Needs',category:'specialty',status:'inquire',base:15},
 {id:'scuffies',title:'VTuber Scuffies',category:'specialty',status:'open',gallery:'vtuber',
  description:'VTuber models that look like I drew them in crayon. The scribbles are intentional! Complex requests may need a custom quote.',
  tables:[rates('Scuffies',[['Model art',35],['Model art and basic rigging',75]])]},
 {id:'model-art',title:'VTuber model art',category:'vtuber',status:'very',gallery:'vtuber',
  description:'Custom character artwork prepared for Live2D. Complex designs, extra parts or unusual requirements may need a custom quote. Rigging is separate.',
  tables:[rates('Model prices',[['Chibi',440],['Half body',625],['Full body',750]]),
   rates('Model add-ons',[['Prop',125],['Extra outfit',375],['Extra hairstyle',125],['Alternative arm',65],['Expression',{low:25,high:65}]],['Add-on','Price each'])]},
 {id:'rigging',title:'VTuber rigging',category:'vtuber',status:'selective',gallery:'vtuber',
  description:'Live2D rigging for prepared model art. Choose a tier based on the movement, tracking, expressions and physics you want.',
  notes:['Final pricing depends on the model and features. Substantial PSD cleanup, cutting, reconstruction and new artwork require a separate quote.'],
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
  description:'If your model is mostly cut, I can tidy up the PSD for Live2D. I’ll check the layer count to price it.',
  tables:[rates('PSD cleanup by layer count',[
   ['Up to 40 layers',50],
   ['41–80 layers',75],
   ['81–150 layers',125],
   ['151–250 layers',175],
   ['251+ layers','Custom quote']
  ],['Layer count','Price'])],
  includes:'Consistent layer and folder names, logical hierarchy, left and right labels, grouping for facial features, hair, body, clothes and accessories, line art above matching base colors, clipping mask checks and duplicate layer review.',
  excludes:'Full cutting, major edits, missing or hidden parts, redesigns, additional expressions or outfits and rigging. Ask for a separate quote.',
  notes:['I keep the original PSD separate, preserve the model’s appearance and keep required rigging parts independent. I review potentially important layers before removal.',
  'Please provide the original layered PSD, permission to edit it, your workflow, naming requirements and known issues. Final layer count after review sets the tier.']},
 {id:'complex-psd',title:'Complex PSD preparation',category:'vtuber',status:'inquire',base:{from:175},description:'For unusually messy files, reconstructions, or 251+ layers. Send the layered file for a review before I quote.'},
 {id:'cutting',title:'VTuber model cutting',category:'vtuber',status:'open',
  description:'I separate existing artwork into parts that can move independently in Live2D. Cutting is priced separately from organization.',
  tables:[rates('Model cutting',[['Chibi',100],['Half body',200],['Full body',300],['Additional outfit',{from:100}],['Additional hairstyle',{from:50}]])],
  includes:'Depending on the quote, separation of eyes, mouth, other facial features, hair, body, clothing and accessories, line art and base color cleanup, layer organization and minor reconstruction.',
  notes:['You must own the artwork or have the original artist’s permission to modify it. I’ll review the source before quoting. Flattened files, missing art, redraws, detailed clothing, unusual anatomy and extra outfits can increase the price.',
  'Some illustrations can’t be converted into a fully functional model. Rigging must be purchased separately.']},
 {id:'complex-cutting',title:'Complex model cutting',category:'vtuber',status:'inquire',description:'I’ll need to review the source artwork before estimating reconstruction and separation work.'},
 {id:'static',title:'Static emotes',category:'emotes',status:'very',gallery:'emotes',
  description:'Transparent PNG files.',turnaround:'About one month, depending on my queue.',
  tables:[rates('Static emotes',[['1',25],['3',70],['6',140]],['Quantity','Bundle price'])]},
 {id:'animated',title:'Animated emotes',category:'emotes',status:'very',gallery:'emotes',
  description:'GIF or WebM files depending on the intended use.',turnaround:'About two months, depending on my queue.',
  tables:[rates('Animated emotes',[['1',50],['3',140],['6',275]],['Quantity','Bundle price'])]},
 {id:'consultation',title:'Server consultation',category:'discord',status:'inquire',base:25,
  description:'Recommendations and planning for channels, roles, permissions, onboarding, navigation, moderation tools, forums, bots and workflows. Implementation is separate.'},
 {id:'cleanup',title:'Existing server cleanup',category:'discord',status:'inquire',base:75,
  description:'We’ll agree on the scope before I reorganize channels, categories, naming, roles, permissions, forums or onboarding and review existing bots. Removing channels, roles or content requires owner approval.'},
 {id:'setup',title:'Discord server setup',category:'discord',status:'selective',
  tables:[rates('Setup packages',[['Basic',100],['Advanced community setup',175]])],
  notes:['Basic covers channels, categories, roles, permissions, welcome and guidelines areas, onboarding and suitable existing bot configuration for smaller communities.',
  'Advanced can add complex roles and permissions, forums, staff channels, onboarding workflows, moderation bot setup, resources and server-specific configuration.'],
  excludes:'Custom bots, premium bot subscriptions and third-party costs.'},
 {id:'restructure',title:'Advanced server restructuring',category:'discord',status:'inquire',description:'Let’s review your current server and agree on the changes you need.'},
 {id:'management',title:'Ongoing server management',category:'discord',status:'inquire',
  description:'Maintenance, channels, roles, permission troubleshooting, bot configuration, infrastructure updates, workflow improvements, documentation and technical support by separate agreement.',
  notes:['We’ll agree on responsibilities, availability, scope and pricing. Daily moderation, dispute resolution, event hosting and around-the-clock support aren’t automatically included.']},
 {id:'bot',title:'Simple Discord community bot',category:'discord',status:'selective',base:200,
  description:'I’ll build a bot for one specific job. We’ll go over what it needs to do before I take it on.',
  includes:'Up to three simple commands or equivalent small features, basic configuration, error handling, setup documentation and the agreed project files.',
  notes:['Possible features include slash commands, greetings, roles, basic verification, info commands, announcements, logging, reminders, utilities, directories, submissions or lightweight automation. Choose a small set. The starting price doesn’t cover this whole list.',
  'Persistent storage, external APIs, complex permissions or extensive automation may exceed the base scope.',
  'We’ll discuss hosting before acceptance. You cover ongoing infrastructure costs unless we agree otherwise. Hosting, databases, premium APIs, domains, ongoing development, monitoring, maintenance and unlimited support aren’t included. Keep credentials private.']},
 {id:'advanced-bot',title:'Advanced bot development',category:'discord',status:'closed',
  description:'I’m not taking large RPG or ARPG bots, economy or inventory systems, automated combat, extensive character management, dashboards, website and bot ecosystems, multi-server services, commercial SaaS, advanced AI or third-party integrations, or large migrations.'}
]
export function openServices(){
 return services.filter(item=>item.status!=='closed')
}
export function findService(id:string){
 return services.find(item=>item.id===id)
}
