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
 'I RP on Discord. I can spend a whole evening with you figuring out why our OCs hate each other.',
 'I love digging through someone’s OC lore and finding the one detail that would make my character’s life so much worse.',
]

const preferredFormats='Script, short paragraphs, quick replies, plotting and swapping headcanons'
const groupSize='Just us or three writers total'
export const quick=[
 ['Me','30+ · English · US Eastern time'],
 ['Where I write','Discord, in private or in public'],
 ['Group size',groupSize],
 ['Favorite plots','OCs with history, bad judgment and a lot to lose'],
 ['How I write',preferredFormats],
 ['Good to know','LGBTQIA+ friendly · Mature RP with adults only']
]
export const availability='I fit RP around friends, hobbies and other projects. I can’t promise daily replies, even if you got three from me yesterday.'
export const compatibility=[
 ['We’ll probably get along','You’ll send me a ridiculous headcanon in the middle of plotting something devastating. We both pitch ideas, say when something bothers us and give each other time to reply. Our OCs can have a falling out and we’ll still be fine.'],
 ['We may want different things','If you mainly want cozy slice of life or a guaranteed romance, I’m probably the wrong person to ask. I also struggle with huge groups, daily reply quotas and having to hit a word count every turn.']
]
export const limit=boundaries[0][1]
export const adultNotice='For mature RP, all writers and characters must be adults. Everyone needs to agree to the scene, and we’ll keep it private or in an age-restricted space. Please ask each time, even if we’ve written something similar before.'
export const priority='Start with what we’ve agreed to for this scene. For anything we haven’t covered, check my OC’s profile first, then use the guidelines below. Everyone’s boundaries still apply.'
export const legend=permission('How to read my permissions',[
 ['OK','Generally fine by me.'],['Ask first','Get a yes from me before you go ahead.'],
 ['Not OK','Please don’t, unless I explicitly change that permission.'],['Unspecified','I haven’t given permission either way. Ask me.']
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
  id:'writing',title:'Post length, format & groups',
  text:[
   'If my OC asks yours a question, I’d like to hear the answer before I write the rest of the conversation. That’s why most of my posts are short.',
   'Write as much as the moment needs. You don’t have to match my post length. Just leave me something to respond to.'
  ],
  charts:[
   preference('What a turn looks like',[
    ['Preferred',preferredFormats],['Welcome','Semi-lit posts, lots of dialogue and the occasional peek inside your OC’s head.'],
    ['Situational','Several paragraphs or more detailed, advanced lit posts when the scene needs them.'],
    ['Not preferred','Novel-length replies, long monologues or a minimum word count.']
   ]),
   preference('Who’s writing',[
    ['Preferred',groupSize],['Situational','Small groups, organized server events or a side thread with a few people from a bigger group.'],
    ['Not preferred','Everyone replying at once, waiting ages for a turn or a crowd of OCs with nothing to do.']
   ])
  ],
  points:[
   ['Where on Discord?','DMs, private channels, forums, group servers and public threads all work. I like being able to find our scenes and logs again without digging through OOC chat and plotting.'],
   ['Taking turns','We can figure out the order as we go. I’m also happy to pause and talk through where we want the scene to go next.']
  ]
 },
 {
  id:'genres',title:'Genres, fandoms & settings',
  text:['I like quiet scenes when there’s something going on between the characters. Making tea with the person who just betrayed you? Absolutely.'],
  charts:[preference('What I’ll write',[
   ['Love','Angst, drama, mystery, adventure, survival, dark fantasy and the supernatural. I love deep lore, psychological tension and choices that change how a character sees themselves.'],
   ['Welcome','Action, fantasy, horror, thrillers, mythology, comedy and dry or dark humor. Also hurt/comfort, found family, political intrigue, betrayal, redemption, tragedy, alternate timelines and personal arcs.'],
   ['Situational','Romance, fluff, slice of life, domestic scenes, training, combat, tournaments, chance meetings and episodic adventures.'],
   ['Not preferred','Fighting the same battle over and over, scenes where nothing changes or a whole plot that ends at “they get together.”']
  ])],
  points:[
   ['Fandoms I’m into',fandoms.join(' · ')],
   ['Where we can set a story','I like original worlds, fandom settings and AUs, especially sci-fi and fantasy with plenty of lore and messy politics. Ask which OCs I’m writing these days. I don’t always have one available for every fandom here.']
  ]
 },
 {
  id:'dynamics',title:'Ways our OCs could know each other',
  text:['I love it when the first person my OC calls for help is also the one who gets on their last nerve.'],
  points:[
   ['Stuck together','Rivals who can’t stand each other, enemies with a common problem or allies whose loyalties pull them in opposite directions.'],
   ['It’s been years','Estranged relatives, exes, former friends or someone who still hasn’t forgiven the other for what happened. I love complicated friendships and messy family histories.'],
   ['Too close','Obsession, dependency, one-sided feelings and toxic attachments. I like writing characters who care about each other and still bring out the worst in each other.'],
   ['Everyday ties','Friends, family, mentors, protectors, coworkers and even the acquaintance they keep running into. I like seeing which connections stick.']
  ]
 },
 {
  id:'shipping',title:'How I approach shipping',
  text:[
   'I’m absolutely up for talking about a ship. I’ve also had plenty of fun just asking “what if?” We can leave it there without making anything canon.',
   'Cute designs get my attention, but I want to see how our OCs handle a disagreement. Sometimes I like them better as rivals or friends.',
   'I’ll happily write the breakup, too. Who gets the mutual friends? Who keeps finding excuses to call?'
  ],
  charts:[preference('Ships & other relationships',[
   ['Preferred','A little time to get to know each other, then see where the chemistry takes us.'],
   ['Welcome','OC × OC, OC × canon, queer and queerplatonic relationships, friendships and found family.'],
   ['Welcome','Enemies or rivals to lovers, slow burns, unrequited crushes, messy triangles, toxic fictional relationships and ships that fall apart.'],
   ['Not preferred','Instant soulmates.']
  ])],
  note:'Please don’t push for a pairing. Either character can say no or change their mind. Shipping our OCs doesn’t mean I’m flirting with you, interested in dating you or consenting to anything outside the story.'
 },
 {
  id:'story',title:'Plotting & what counts as canon',
  text:[
   'We can start small. What do our OCs both want, and why can only one of them have it?',
   'I like having a rough plan, even if our OCs ruin it.'
  ],
  charts:[preference('Story pace',[
   ['Preferred','Quick exchanges with a little breathing room between big story beats.'],
   ['Welcome','Gradual character growth, standalone episodes, longer arcs and connections we can pick up again later.'],
   ['Not preferred','Getting stuck in the same conversation or changing a character’s whole outlook overnight.']
  ])],
  points:[
   ['Planning together','Let’s both pitch ideas and build out the setting. I like surprises, especially when an old decision catches up with someone. Check with me before we make a major change.'],
   ['Playing with AUs','We can change a design, try another timeline, cross worlds if they fit or see how a relationship might have ended differently. Sometimes I just want to try a scene for fun.'],
   ['Making it official','A scene only becomes canon if everyone involved agrees. My OC profiles and established lore stay as written unless I explicitly approve a change.']
  ]
 }
]

export const mature:Topic={
 id:'mature',title:'Mature & sensitive themes',
 text:[
  'I write adult characters and I’m open to mature scenes when everyone involved is an adult and we agree first.',
  'Sensitive subjects need a conversation before they show up on the page. If you’re unsure, ask.'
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
  'Please don’t assume an OC is available just because they’re on Ruupedia. Ask me before you involve them in a scene, ship or long-term plot.'
 ],
 charts:[
  legend,
  permission('In a scene',[
   ['OK','Starting a conversation or interaction with my OC in a shared space we’ve both joined.'],
   ['Ask first','Pairing them, changing their relationships, or pulling them into a major plot.'],
   ['Not OK','Speaking for them, rewriting their canon or deciding their feelings without me.']
  ])
 ]
}

export const artwork:Topic={
 id:'art-permissions',title:'Fan art & depictions',
 text:[
  'I love seeing art of my characters. Credit, ownership and how the piece can be used still matter.',
  'Suggestive art of adult characters and some darker imagery are generally fine. Check with me for anything more explicit or commercial.'
 ],
 charts:[permission('Artwork of my OCs',[
  ['OK','Personal fan art, sketches and non-commercial shares with credit.'],
  ['Ask first','Suggestive or dark pieces you’re unsure about, commissions of my OCs, or public posts that need extra context.'],
  ['Not OK','Commercial use, NFTs, AI training data or claiming my designs as your own.']
 ])]
}

export const etiquette:Topic={
 id:'boundaries',title:'Hard limits & scene etiquette',
 text:[
  limit,
  'Current agreements for a scene come first. After that, check the individual OC’s profile, then these defaults.'
 ],
 charts:[permission('While we write',[
  ['OK','Pausing to check in, gentle OOC reminders and adjusting the scene together.'],
  ['Ask first','Big tonal shifts, introducing new trauma for my OC or involving other people’s characters.'],
  ['Not OK','Ignoring a stated boundary, continuing after I’ve asked to stop or treating RP consent as optional.']
 ])],
 points:[[boundaries[0][0],boundaries[0][1]]]
}

export const communication:Topic={
 id:'ooc',title:'Out of character & ownership',
 text:[
  'I appreciate clear OOC chat. Tell me when something feels off. I’ll do the same.',
  'You keep your characters and writing. I keep mine. Credit each other when sharing logs or art from our scenes.'
 ],
 charts:[permission('Use & ownership',[
  ['OK','Saving our logs for personal reference and quoting short bits with credit.'],
  ['Ask first','Posting full scenes publicly or adapting them into other projects.'],
  ['Not OK','Commercial reuse of my writing or characters without permission.']
 ])],
 points:[
  ['Gentle reminders','A nudge if I’ve gone quiet is welcome. No guilt trips needed.'],
  ['Planning','I like plotting together and taking our time with longer stories.']
 ]
}

export const gettingStarted={
 characters:'Most of my original characters live on Ruupedia. Browse their profiles, then ask me who’s currently open for scenes.',
 ships:[
  ['Sasuke','Akene'],
  ['Sephiroth','Faye'],
  ['Hao','Asame'],
 ] as [string,string][],
 contact:'The easiest way to reach me about RP is Discord. Say hi, tell me what kind of scene you’re hoping for and which OCs you’re thinking about.',
 ideas:'A “what if?” is plenty. We can figure out the rest together.'
}
