import {websites} from '../config/site'
export interface Project {
 id:string
 title:string
 description:string
 url?:string
 discord?:string
 status?:string
}
export const projects:Project[] = [
 {id:'ruupedia',title:'Ruupedia',url:websites.oc,description:'Where I keep my OC profiles and world lore.'},
 {id:'octhology',title:'OCthology',discord:'https://discord.gg/aJaNtRKaZt',description:'A Discord server where we share our OCs and talk about the worlds they live in.'},
 {id:'pokimono',title:'Pokimono',url:'https://pokimono.net/',status:'Discord closed',description:'A Pokémon-inspired kemonomimi roleplaying community.'},
 {id:'roots',title:'Roots of the Wild',url:'https://rootsofthewild.net/',status:'Discord closed',description:'An art roleplaying community inspired by The Legend of Zelda.'},
 {id:'ninji',title:'Ninji',url:'https://ninjibot-dashboard-production.up.railway.app/',discord:'https://discord.com/invite/ppgKzPA4UE',description:'Visit the Ninji dashboard or join the community on Discord.'},

]
