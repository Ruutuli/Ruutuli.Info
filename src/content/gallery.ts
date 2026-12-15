export interface FocalPoint {x:number,y:number}

export interface Example {
 id:string
 src:string
 alt:string
 title?:string
 preview?:string
 format?:'video'|'gif'|'image'|'youtube'
 youtubeId?:string
 stage?:'Before'|'After'
 rendering?:string
 commissionType?:string
 priceMode?:'from'|'exact'
 priceValue?:number
 focalPoint?:FocalPoint
 zoom?:number
 caption?:string
}

export interface Gallery {
 title:string
 category?:string
 service?:string
 items:Example[]
}

let n=0
function nextId(prefix:string){
 n+=1
 return `${prefix}-${n}`
}

export function exampleLabel(type:string,rendering?:string){
 return rendering?`${type} · ${rendering}`:type
}

function image(file:string,extra:Partial<Example>={}):Example{
 const base=file.replace(/\.(png|jpe?g|gif|webp)$/i,'')
 const isGif=file.endsWith('.gif')
 const type=extra.title||extra.commissionType||'Artwork'
 const alt=extra.alt||exampleLabel(type,extra.rendering)
 return {
  id:extra.id||nextId(base),
  format:isGif?'gif':'image',
  src:'/assets/art/'+file,
  preview:isGif?undefined:'/assets/art/'+base+'.webp',
  ...extra,
  alt,
  caption:extra.caption||alt
 }
}

function youtube(id:string,title:string,extra:Partial<Example>={}):Example{
 const alt=extra.alt||title
 return {
  id:extra.id||`yt-${id}`,
  format:'youtube',
  youtubeId:id,
  src:`https://www.youtube.com/watch?v=${id}`,
  preview:`https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
  title,
  ...extra,
  alt,
  caption:extra.caption||title
 }
}

/** Illustration table: Chibi / Headshot / Bust / Full body × Sketch / Lines / Flats / Full color */
const rate={
 chibi:{sketch:20,lines:30,flats:50,full:90},
 headshot:{sketch:25,lines:40,flats:65,full:105},
 bust:{sketch:40,lines:55,flats:90,full:150},
 full:{sketch:50,lines:75,flats:120,full:200},
 miniRef:15,
 chibiRef:120,
 chibibit:25,
 squibble:190,
 designChibi:100,
 scuffieArt:35,
 emote:25
} as const

export const galleries={
 // Chibi refs = existing designs (swapped image set)
 refs:{title:'Chibi refs',category:'designs',service:'chibi-reference',items:[
  image('character-1.png',{title:'Chibi ref',commissionType:'Chibi reference',rendering:'Existing design',priceMode:'from',priceValue:rate.chibiRef,focalPoint:{x:50,y:25},zoom:1.35}),
  image('character-2.png',{title:'Chibi ref',commissionType:'Chibi reference',rendering:'Existing design',priceMode:'from',priceValue:rate.chibiRef,focalPoint:{x:48,y:28},zoom:1.3})
 ]},
 bits:{title:'Chibibits',category:'illustrations',service:'chibibits',items:[
  image('heads-2.png',{title:'Chibibits',commissionType:'Chibibits',priceMode:'exact',priceValue:rate.chibibit,focalPoint:{x:32,y:42},zoom:1.35}),
  image('heads-1.png',{title:'Chibibits',commissionType:'Chibibits',priceMode:'exact',priceValue:rate.chibibit,focalPoint:{x:50,y:40},zoom:1.3}),
  image('heads-3.png',{title:'Chibibits',commissionType:'Chibibits',priceMode:'exact',priceValue:rate.chibibit,focalPoint:{x:68,y:38},zoom:1.35})
 ]},
 illustrations:{title:'Illustrations',category:'illustrations',service:'illustrations',items:[
  image('hizashi-2026-transparent.png',{title:'Full body',commissionType:'Full body',rendering:'Flat color',priceMode:'exact',priceValue:rate.full.flats,focalPoint:{x:48,y:22},zoom:1.45}),
  image('sash.png',{title:'Full body',commissionType:'Full body',rendering:'Flat color + min shading',priceMode:'exact',priceValue:rate.full.flats,focalPoint:{x:52,y:18},zoom:1.55}),
  image('asame.png',{title:'Half body',commissionType:'Bust',rendering:'Full color',priceMode:'exact',priceValue:rate.bust.full,focalPoint:{x:45,y:24},zoom:1.4}),
  image('meyn-hs.png',{title:'Headshot',commissionType:'Headshot',rendering:'Flat color',priceMode:'exact',priceValue:rate.headshot.flats,focalPoint:{x:50,y:35},zoom:1.2}),
  image('unmeine-inu.png',{title:'Headshot',commissionType:'Headshot',rendering:'Full color',priceMode:'exact',priceValue:rate.headshot.full,focalPoint:{x:48,y:32},zoom:1.25}),
  image('formari.png',{title:'Headshot',commissionType:'Headshot',rendering:'Full color',priceMode:'exact',priceValue:rate.headshot.full,focalPoint:{x:50,y:30},zoom:1.22})
 ]},
 portraits:{title:'Portraits',category:'illustrations',service:'illustrations',items:[
  image('poe2021.png',{title:'Headshot',commissionType:'Headshot',rendering:'Full color',priceMode:'exact',priceValue:rate.headshot.full,focalPoint:{x:50,y:36},zoom:1.2}),
  image('ranma.png',{title:'Headshot',commissionType:'Headshot',rendering:'Full color',priceMode:'exact',priceValue:rate.headshot.full,focalPoint:{x:48,y:30},zoom:1.3}),
  image('akrrrr.png',{title:'Half body',commissionType:'Bust',rendering:'Full color',priceMode:'exact',priceValue:rate.bust.full,focalPoint:{x:50,y:28},zoom:1.25})
 ]},
 chibis:{title:'Chibis',category:'illustrations',service:'illustrations',items:[
  image('asa.png',{title:'Chibi',commissionType:'Chibi',rendering:'Full color',priceMode:'exact',priceValue:rate.chibi.full,focalPoint:{x:50,y:30},zoom:1.2}),
  image('arthur.png',{title:'Chibi',commissionType:'Chibi',rendering:'Full color',priceMode:'exact',priceValue:rate.chibi.full,focalPoint:{x:48,y:28},zoom:1.25}),
  image('crayon-akene.png',{title:'Chibi',commissionType:'Chibi',rendering:'Crayon',priceMode:'exact',priceValue:rate.chibi.flats,focalPoint:{x:52,y:34},zoom:1.15}),
  image('faye.png',{title:'Chibi',commissionType:'Chibi',rendering:'Flat color + min shading',priceMode:'exact',priceValue:rate.chibi.flats,focalPoint:{x:50,y:26},zoom:1.22})
 ]},
 squibbles:{title:'Squibbles',category:'illustrations',service:'squibbles',items:[
  image('akene.gif',{title:'Squibble',commissionType:'Squibbles',rendering:'Animated',priceMode:'exact',priceValue:rate.squibble,preview:'/assets/art/akene.webp',focalPoint:{x:50,y:32},zoom:1.2}),
  image('azian.gif',{title:'Squibble',commissionType:'Squibbles',rendering:'Animated',priceMode:'exact',priceValue:rate.squibble,preview:'/assets/art/azian.webp',focalPoint:{x:50,y:36},zoom:1.15})
 ]},
 vtref:{title:'VTuber reference sheet',category:'designs',service:'full-reference',items:[
  image('kaiya-vt-ref.png',{title:'Full body ref',commissionType:'Full body reference sheet',priceMode:'exact',priceValue:300,focalPoint:{x:28,y:22},zoom:1.55})
 ]},
 // Character design mini refs = swapped image set (aemu family)
 designs:{title:'Character design mini refs',category:'designs',service:'mini-reference',items:[
  image('aemu.png',{title:'Mini ref',commissionType:'Mini OC reference',priceMode:'exact',priceValue:rate.miniRef,focalPoint:{x:50,y:28},zoom:1.15}),
  image('gniess.png',{title:'Mini ref',commissionType:'Mini OC reference',priceMode:'exact',priceValue:rate.miniRef,focalPoint:{x:48,y:30},zoom:1.1}),
  image('mimi.png',{title:'Mini ref',commissionType:'Mini OC reference',priceMode:'exact',priceValue:rate.miniRef,focalPoint:{x:52,y:32},zoom:1.12}),
  image('oren.png',{title:'Mini ref',commissionType:'Mini OC reference',priceMode:'exact',priceValue:rate.miniRef,focalPoint:{x:50,y:26},zoom:1.18})
 ]},
 vtuber:{title:'VTuber model showcases',category:'vtuber',service:'model-art',items:[
  youtube('A5dgg1A7W0E','Scuffie',{commissionType:'Scuffie',rendering:'Model art',priceMode:'from',priceValue:rate.scuffieArt}),
  youtube('I3xJHcrQvdE','Simple tier',{commissionType:'Rigging',rendering:'Simple tier',priceMode:'from',priceValue:1000}),
  youtube('YQJ4GOQXP4Q','Complex tier',{commissionType:'Rigging',rendering:'Complex tier',priceMode:'from',priceValue:1625}),
  youtube('n_siaGHE7lc','Complex tier',{commissionType:'Rigging',rendering:'Complex tier',priceMode:'from',priceValue:1625}),
  youtube('sYq0-_E-GH0','Complex tier',{commissionType:'Rigging',rendering:'Complex tier',priceMode:'from',priceValue:1625})
 ]},
 emotes:{title:'Emotes',category:'emotes',service:'static',items:[
  image('emote-hearts.png',{title:'Static emotes',commissionType:'Static emotes',priceMode:'from',priceValue:rate.emote,focalPoint:{x:50,y:50},zoom:1.05}),
  image('emote-1.png',{title:'Emote set',commissionType:'Static emotes',priceMode:'from',priceValue:rate.emote,focalPoint:{x:50,y:30},zoom:1.2}),
  image('emote-2.png',{title:'Emote set',commissionType:'Static emotes',priceMode:'from',priceValue:rate.emote,focalPoint:{x:50,y:28},zoom:1.2}),
  image('emote-3.png',{title:'Emote set',commissionType:'Static emotes',priceMode:'from',priceValue:rate.emote,focalPoint:{x:50,y:32},zoom:1.15}),
  image('emote-4.png',{title:'Emote set',commissionType:'Static emotes',priceMode:'from',priceValue:rate.emote,focalPoint:{x:50,y:40},zoom:1.2}),
  image('emote-5.png',{title:'Emote set',commissionType:'Static emotes',priceMode:'from',priceValue:rate.emote,focalPoint:{x:50,y:35},zoom:1.2})
 ]}
} satisfies Record<string,Gallery>

export type GalleryKey=keyof typeof galleries

export const illustrationCompare:Example[]=[
 image('unmeine-inu.png',{
  id:'compare-headshot',title:'Headshot',commissionType:'Headshot',rendering:'Full color',
  priceMode:'exact',priceValue:rate.headshot.full,focalPoint:{x:48,y:32},zoom:1.25
 }),
 image('asame.png',{
  id:'compare-half',title:'Half body',commissionType:'Bust',rendering:'Full color',
  priceMode:'exact',priceValue:rate.bust.full,focalPoint:{x:45,y:28},zoom:1.3
 }),
 image('hizashi-2026-transparent.png',{
  id:'compare-full',title:'Full body',commissionType:'Full body',rendering:'Flat color',
  priceMode:'exact',priceValue:rate.full.flats,focalPoint:{x:48,y:22},zoom:1.35
 })
]

export function galleriesForCategory(category:string):[GalleryKey,Gallery][]{
 return Object.entries(galleries).filter(([,g])=>g.category===category) as [GalleryKey,Gallery][]
}

export function formatExamplePrice(item:Example):string|undefined{
 if(item.priceValue===undefined)return
 const usd=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0})
 return item.priceMode==='from'?`From ${usd.format(item.priceValue)}`:usd.format(item.priceValue)
}
