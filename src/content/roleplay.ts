import {boundaries} from './boundaries'
import {fandoms} from './pastimes'

type Preference = 'Love'|'Preferred'|'Welcome'|'Situational'|'Not preferred'
type Permission = 'OK'|'Ask first'|'Not OK'|'Unspecified'
export type Chart = {
 title:string
} & ({kind:'preference',rows:[Preference,string][]}|{kind:'permission',rows:[Permission,string][]})

const preference=(title:string,rows:[Preference,string][]):Chart=>({title,kind:'preference',rows})
const permission=(title:string,rows:[Permission,string][]):Chart=>({title,kind:'permission',rows})

export const labels = {
 'Love':['♥','berry'],'Preferred':['★','berry'],'Welcome':['✓','mint'],
 'Situational':['◇','sky'],'Not preferred':['–','lilac'],
 'OK':['✓','mint'],'Ask first':['?','sky'],'Not OK':['×','berry'],'Unspecified':['…','lilac']
} as const

export const intro=[
 'I RP on Discord, mostly with OCs. Give me two characters who can’t stand each other and I’m set for the evening.',
 'I like digging through your OC’s lore and finding the one detail that would make my character’s life worse.',
]

const preferredFormats='Script, short paragraphs, quick replies, plotting and swapping headcanons'
const groupSize='Just us or three writers total'
export const quick=[
 ['Me','30+ · English · US Eastern time'],
 ['Where','Discord, private or public'],
 ['Group size',groupSize],
 ['Favorite plots','OCs with history, bad judgment and a lot to lose'],
 ['Style',preferredFormats],
 ['Good to know','LGBTQIA+ friendly · Mature RP is adults only']
]
export const availability='I fit RP around friends, hobbies and other projects. I can’t promise daily replies, even if you got three from me yesterday.'
export const compatibility=[
 ['We’ll probably get along','You send me a ridiculous headcanon in the middle of plotting something devastating. We both pitch ideas, say when something’s off and give each other time to reply. Our OCs can fall out and we stay fine.'],
 ['Maybe not','If you want cozy slice of life or a guaranteed romance, I’m probably not your person. I also don’t do huge groups, daily reply quotas or word counts.']
]
export const limit=boundaries[0][1]
export const adultNotice='Mature RP is adults only, writers and characters both. Everyone agrees to the scene first, we keep it private or in an age-restricted space, and you ask each time.'
export const priority='Order of rules: what we’ve agreed for this scene, then the OC’s profile, then the defaults here. Everyone’s boundaries apply throughout.'
export const legend=permission('Permission key',[
 ['OK','Fine by me.'],['Ask first','Get a yes before you go ahead.'],
 ['Not OK','Please don’t, unless I say otherwise.'],['Unspecified','Not decided. Ask me.']
])

interface Topic {
 id:string
 title:string
 text:string[]
 charts?:Chart[]
 points?:string[][]
 note?:string
}

export const topics:Topic[]=[
 {
  id:'writing',title:'How I write',
  text:[
   'I like hearing your OC’s answer before I write the rest of the conversation, so my posts are short.',
   'Write what the moment needs. Just leave me something to respond to.'
  ],
  charts:[
   preference('Posts',[
    ['Preferred',preferredFormats],
    ['Welcome','Semi-lit, lots of dialogue, the occasional peek inside your OC’s head. Longer posts when a scene needs them.'],
    ['Not preferred','Novel-length replies, long monologues, minimum word counts.']
   ]),
   preference('Group size',[
    ['Preferred',groupSize],
    ['Situational','Small groups, server events, or a side thread from a bigger group.'],
    ['Not preferred','Everyone replying at once, long waits for a turn, OCs with nothing to do.']
   ])
  ],
  points:[
   ['Where','DMs, private channels, forums and public threads all work. I just want to find our scenes again without digging through OOC chat.']
  ]
 },
 {
  id:'genres',title:'What I write',
  text:['Quiet scenes are great when something’s going on between the characters. Making tea with the person who just betrayed you? Absolutely.'],
  charts:[preference('Genres',[
   ['Love','Angst, drama, mystery, adventure, survival, dark fantasy, the supernatural, deep lore and psychological tension.'],
   ['Welcome','Action, horror, thrillers, mythology, comedy and dark humor, hurt/comfort, found family, political intrigue, betrayal, redemption, tragedy and AUs.'],
   ['Situational','Romance, fluff, slice of life, training, combat and tournaments.'],
   ['Not preferred','Fighting the same battle over and over, scenes where nothing changes, plots that end at “they get together.”']
  ])],
  points:[
   ['Fandoms',fandoms.join(' · ')],
   ['Settings','Original worlds, fandom settings and AUs, especially sci-fi and fantasy with lots of lore and messy politics. Ask which OCs I’m writing right now. I don’t have one open for every fandom.']
  ]
 },
 {
  id:'relationships',title:'OC relationships & ships',
  text:[
   'My favorite setup is when the first person my OC calls for help is also the one who gets on their last nerve.',
   'Ships are fine to talk about. So is a plain “what if?” with nothing made canon.'
  ],
  charts:[
   preference('Dynamics',[
    ['Love','Rivals, estranged family, exes, former friends, obsession, dependency and toxic attachments. Characters who care about each other and still bring out the worst in each other.'],
    ['Welcome','Friends, family, mentors, protectors, coworkers and the acquaintance they keep running into.']
   ]),
   preference('Ships',[
    ['Preferred','Some time to get to know each other, then see where the chemistry goes.'],
    ['Welcome','OC × OC, OC × canon, queer and queerplatonic, friendships and found family. Enemies or rivals to lovers, slow burns, unrequited crushes, messy triangles, toxic ships and ships that fall apart.'],
    ['Not preferred','Instant soulmates.']
   ])
  ],
  note:'Please don’t push for a pairing. Either character can say no or change their mind. Shipping our OCs doesn’t mean I’m flirting with you or consenting to anything outside the story.'
 },
 {
  id:'story',title:'Plotting & canon',
  text:[
   'Start small: what do both OCs want, and why can only one of them have it? A rough plan helps, even if our OCs wreck it.'
  ],
  charts:[preference('Pace',[
   ['Preferred','Quick exchanges with room between big story beats.'],
   ['Welcome','Slow character growth, standalone episodes and longer arcs.'],
   ['Not preferred','Looping the same conversation or changing a character’s whole outlook overnight.']
  ])],
  points:[
   ['Planning','We both pitch ideas and build the setting. I like surprises, but check with me before major changes.'],
   ['AUs','Redesigns, other timelines, crossovers and “how it could have ended” scenes are all fine.'],
   ['Canon','Nothing is canon unless everyone involved agrees. My OC profiles stay as written unless I approve a change.']
  ]
 }
]

export const mature:Topic={
 id:'mature',title:'Mature & sensitive themes',
 text:[
  'Adult characters and adult writers only, and only after we’ve both agreed.',
  'Sensitive subjects get a conversation before they show up on the page. If you’re unsure, ask.'
 ],
 charts:[preference('Mature content',[
  ['Welcome','Mature themes with adults only, discussed ahead of time and kept private or age-restricted.'],
  ['Situational','Suggestive moments, darker emotional material and body horror when they serve the story.'],
  ['Not preferred','Anything we haven’t agreed to, or pushing past a stated limit.']
 ])]
}

export const characters:Topic={
 id:'oc-permissions',title:'Using my OCs',
 text:[
  priority,
  'Being on Ruupedia doesn’t mean an OC is available. Ask before involving them in a scene, ship or long plot.'
 ],
 charts:[
  legend,
  permission('In a scene',[
   ['OK','Starting a conversation with my OC in a shared space we’ve both joined.'],
   ['Ask first','Pairing them, changing their relationships or pulling them into a major plot.'],
   ['Not OK','Speaking for them, rewriting their canon or deciding their feelings without me.']
  ])
 ]
}

export const artwork:Topic={
 id:'art-permissions',title:'Fan art',
 text:[
  'I love fan art of my characters. Credit and ownership matter.',
  'Suggestive art of adult characters and some dark imagery is fine. Ask about anything more explicit or commercial.'
 ],
 charts:[permission('Art of my OCs',[
  ['OK','Personal fan art, sketches and non-commercial shares with credit.'],
  ['Ask first','Suggestive or dark pieces you’re unsure about, commissions of my OCs, or public posts that need context.'],
  ['Not OK','Commercial use, NFTs, AI training data or claiming my designs as your own.']
 ])]
}

export const etiquette:Topic={
 id:'boundaries',title:'Hard limits, OOC & logs',
 text:[
  limit,
  'Clear OOC chat is welcome both ways. Tell me when something feels off and I’ll do the same. You keep your characters and writing, I keep mine.'
 ],
 charts:[
  permission('While we write',[
   ['OK','Pausing to check in, gentle OOC reminders and adjusting the scene together.'],
   ['Ask first','Big tonal shifts, new trauma for my OC or involving other people’s characters.'],
   ['Not OK','Ignoring a stated boundary or continuing after I’ve asked to stop.']
  ]),
  permission('Logs & ownership',[
   ['OK','Saving our logs for yourself and quoting short bits with credit.'],
   ['Ask first','Posting full scenes publicly or adapting them into other projects.'],
   ['Not OK','Commercial reuse of my writing or characters.']
  ])
 ],
 points:[['Reminders','A nudge if I’ve gone quiet is fine. No guilt trips needed.']]
}

export const gettingStarted={
 characters:'Most of my OCs live on Ruupedia. Browse their profiles, then ask who’s open for scenes.',
 ships:[
  ['Sasuke','Akene'],
  ['Sephiroth','Faye'],
  ['Hao','Asame'],
 ] as [string,string][],
 contact:'Discord is the easiest way to reach me. Say hi, tell me what kind of scene you want and which OCs you’re thinking of.',
 ideas:'A “what if?” is plenty to start with.'
}
