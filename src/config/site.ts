export const websites = {
 cosplay: 'https://ruutuli.com/',
 oc: 'https://ruupedia.com/',
}

export const site = {
 title: 'ruutuli.info',
 owner: 'Ruutuli',
 welcome: 'Welcome!',
 quick: 'Quick links',
 interests: 'Featured interests',
 projects: 'Featured projects',
 links: [
  ['✎', 'Art & Commissions', '/art/'],
  ['♡', 'Cosplay', websites.cosplay],
  ['☆', 'Original characters', websites.oc],
 ],
} as const
