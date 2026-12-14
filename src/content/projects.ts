export interface Project {
 id:string
 title:string
 description:string
 thumbnail?:string
 url?:string
 status?:string
}
export const projects:Project[] = [
 {id:'ruupedia',title:'Ruupedia',description:'Personal OC and worldbuilding wiki.'},
 {id:'octhology',title:'OCthology',description:'A community for original character creators.'},
 {id:'pokimono',title:'Pokimono',description:'Pokémon-inspired roleplaying community.'},
 {id:'roots',title:'Roots of the Wild',description:'Zelda-inspired art roleplaying game.'},
 {id:'almanac',title:'RP Almanac',description:'Roleplaying community and partner search directory.'}
]
