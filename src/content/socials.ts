import {websites} from '../config/site'
export const handle='@ruutuli'
export type Link = {label:string, url?:string,symbol?:string,note?:string,profile?:boolean}
export const socials:{title:string, links:Link[]}[] = [
 {title:'Socials', links:[
  {label:'Discord',symbol:'✦',note:'My personal & gaming server',url:'https://discord.gg/HVHWhCNEqn'},
  {profile:true,label:'Bluesky',symbol:'☁',url:'https://bsky.app/profile/ruutuli.bsky.social'},
  {profile:true,label:'X (Twitter)',symbol:'𝕏',url:'https://twitter.com/Ruutuli'},
  {profile:true,label:'Twitch',symbol:'✧',url:'https://www.twitch.tv/ruutuli'},
  {profile:true,label:'Instagram',symbol:'◎',url:'https://www.instagram.com/ruutuli'},
  {profile:true,label:'Tumblr',symbol:'t',url:'https://www.tumblr.com/ruutuli'},
  {profile:true,label:'VGen',symbol:'✎',note:'Commissions',url:'https://vgen.co/ruutuli'}
 ]},
 {title:'My websites',links:[
  {label:'ruutuli.com',note:'Cosplay',symbol:'✧',url:websites.cosplay},
  {label:'ruupedia.com',note:'Original characters',symbol:'☆',url:websites.oc}
 ]},
 {title:'Cosplay resources',links:[
  {label:'OhMyKitty',note:'Contacts',url:'https://ohmykitty4u.com/'},
  {label:'Dangerous Ladies',note:'3D models',url:'https://dangerousladies.ca/'},
  {label:'Cults3D',note:'3D models',url:'https://cults3d.com/'}
 ]},
 {title:'Shops & lists',links:[
  {label:'Amazon wishlist',url:'https://www.amazon.com/hz/wishlist/ls/1MONU2BP01869?ref_=wl_share'}
 ]}
]
export const emptyLinks = 'Links coming soon.'
