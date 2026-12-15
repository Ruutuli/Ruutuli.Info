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

export const galleries={
 // Chibi refs = existing designs (swapped image set)
 refs:{title:'Chibi refs',category:'designs',service:'chibi-reference',items:[
  image('character-1.png',{title:'Chibi ref',commissionType:'Chibi reference',rendering:'Existing design',focalPoint:{x:50,y:25},zoom:1.35}),
  image('character-2.png',{title:'Chibi ref',commissionType:'Chibi reference',rendering:'Existing design',focalPoint:{x:48,y:28},zoom:1.3})
 ]},
 bits:{title:'Chibibits',category:'illustrations',service:'chibibits',items:[
  image('heads-2.png',{title:'Chibibits',commissionType:'Chibibits',focalPoint:{x:32,y:42},zoom:1.35}),
  image('heads-1.png',{title:'Chibibits',commissionType:'Chibibits',focalPoint:{x:50,y:40},zoom:1.3}),
  image('heads-3.png',{title:'Chibibits',commissionType:'Chibibits',focalPoint:{x:68,y:38},zoom:1.35})
 ]},
 illustrations:{title:'Illustrations',category:'illustrations',service:'illustrations',items:[
  image('hizashi-2026-transparent.png',{title:'Full body',commissionType:'Full body',rendering:'Flat color',focalPoint:{x:48,y:22},zoom:1.45}),
  image('sash.png',{title:'Full body',commissionType:'Full body',rendering:'Flat color + min shading',focalPoint:{x:52,y:18},zoom:1.55}),
  image('asame.png',{title:'Bust',commissionType:'Bust',rendering:'Full color',focalPoint:{x:45,y:24},zoom:1.4}),
  image('meyn-hs.png',{title:'Headshot',commissionType:'Headshot',rendering:'Flat color',focalPoint:{x:50,y:35},zoom:1.2}),
  image('unmeine-inu.png',{title:'Headshot',commissionType:'Headshot',rendering:'Full color',focalPoint:{x:48,y:32},zoom:1.25}),
  image('formari.png',{title:'Headshot',commissionType:'Headshot',rendering:'Full color',focalPoint:{x:50,y:30},zoom:1.22}),
  image('poe2021.png',{title:'Headshot',commissionType:'Headshot',rendering:'Full color',focalPoint:{x:50,y:36},zoom:1.2}),
  image('ranma.png',{title:'Headshot',commissionType:'Headshot',rendering:'Full color',focalPoint:{x:48,y:30},zoom:1.3}),
  image('akrrrr.png',{title:'Bust',commissionType:'Bust',rendering:'Full color',focalPoint:{x:50,y:28},zoom:1.25}),
  image('asa.png',{title:'Chibi',commissionType:'Chibi',rendering:'Full color',focalPoint:{x:50,y:30},zoom:1.2}),
  image('arthur.png',{title:'Chibi',commissionType:'Chibi',rendering:'Full color',focalPoint:{x:48,y:28},zoom:1.25}),
  image('crayon-akene.png',{title:'Chibi',commissionType:'Chibi',rendering:'Crayon',focalPoint:{x:52,y:34},zoom:1.15}),
  image('faye.png',{title:'Chibi',commissionType:'Chibi',rendering:'Flat color + min shading',focalPoint:{x:50,y:26},zoom:1.22})
 ]},
 squibbles:{title:'Squibbles',category:'illustrations',service:'squibbles',items:[
  image('akene.gif',{title:'Squibble',commissionType:'Squibbles',rendering:'Animated',preview:'/assets/art/akene.webp',focalPoint:{x:50,y:32},zoom:1.2}),
  image('azian.gif',{title:'Squibble',commissionType:'Squibbles',rendering:'Animated',preview:'/assets/art/azian.webp',focalPoint:{x:50,y:36},zoom:1.15})
 ]},
 // Character design mini refs = swapped image set (aemu family)
 designs:{title:'Character design mini refs',category:'designs',service:'mini-reference',items:[
  image('aemu.png',{title:'Mini ref',commissionType:'Mini OC reference',focalPoint:{x:50,y:28},zoom:1.15}),
  image('gniess.png',{title:'Mini ref',commissionType:'Mini OC reference',focalPoint:{x:48,y:30},zoom:1.1}),
  image('mimi.png',{title:'Mini ref',commissionType:'Mini OC reference',focalPoint:{x:52,y:32},zoom:1.12}),
  image('oren.png',{title:'Mini ref',commissionType:'Mini OC reference',focalPoint:{x:50,y:26},zoom:1.18})
 ]},
 scuffies:{title:'Scuffie showcase',category:'vtuber',service:'scuffies',items:[
  youtube('A5dgg1A7W0E','Scuffie',{commissionType:'Scuffie',rendering:'Model art'})
 ]},
 modelArt:{title:'VTuber model art',category:'vtuber',service:'model-art',items:[
  image('kaiya-vt-ref.png',{title:'Kaiya · Full body VTuber model art',commissionType:'Full body',alt:'Kaiya with blue hair, a purple outfit and four expressions',caption:'Kaiya · Full body VTuber model art'})
 ]},
 vtuber:{title:'Rigging showcases',category:'vtuber',service:'rigging',items:[
  youtube('I3xJHcrQvdE','Simple tier',{commissionType:'Rigging',rendering:'Simple tier'}),
  youtube('YQJ4GOQXP4Q','Complex tier',{commissionType:'Rigging',rendering:'Complex tier'}),
  youtube('n_siaGHE7lc','Complex tier',{commissionType:'Rigging',rendering:'Complex tier'}),
  youtube('sYq0-_E-GH0','Complex tier',{commissionType:'Rigging',rendering:'Complex tier'})
 ]},
 serverSetup:{title:'Discord server setup',category:'discord',service:'setup',items:[
  image('emote-1.png',{title:'Discord · Channel layout',zoom:1}),
  image('emote-3.png',{title:'Discord · Role organization',zoom:1})
 ]},
 botExamples:{title:'Discord bot examples',category:'discord',service:'bot',items:[
  image('emote-2.png',{title:'Index · Welcome message',zoom:1}),
  image('emote-4.png',{title:'Discord · Interactive role picker',zoom:1}),
  image('emote-5.png',{title:'Clerk Cat · Server rules',zoom:1})
 ]},
 emotes:{title:'Static emotes',category:'emotes',service:'static',items:[
  image('kaiya-sf1.png',{title:'Static emote'}),
  image('kaiya-r8.png',{title:'Static emote'}),
  image('kaiya-u8.png',{title:'Static emote'})
 ]},
 animated:{title:'Animated emotes',category:'emotes',service:'animated',items:[
  image('kaiya-f8.gif',{title:'Animated emote',preview:'/assets/art/kaiya-f8.webp'}),
  image('kaiya-u9.gif',{title:'Animated emote',preview:'/assets/art/kaiya-u9.webp'}),
  image('kaiya-i7.gif',{title:'Animated emote',preview:'/assets/art/kaiya-i7.webp'})
 ]}
} satisfies Record<string,Gallery>

export type GalleryKey=keyof typeof galleries


