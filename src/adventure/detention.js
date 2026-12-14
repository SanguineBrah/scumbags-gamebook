// DETENTION — get a stolen grimoire back from a gang of delinquent wizards. For a level 5–6 scumbag.

export const META = {
  tier: 6, id: 'detention', title: 'Detention', levels: '5–6', final: 'headmistress',
  blurb: 'The worst pupils at the Collegium Arcana have stolen the Headmistress’s grimoire and set up as a gang in the town of Muttering, selling protection from themselves. The school inspectors arrive on Friday. Headmistress Grimble will pay 300 gold to have the book back on her desk by then, and its thieves in detention.',
};

const delinquent = { name: 'Delinquent wizard', lvl: 3, hp: 10, range: 'medium', dmg: '6', onHit: { stat: 'Dex', dd: 6, label: 'keep your footing', text: 'A gob of Grease lands at your feet.', effect: 'prone' }, note: 'Casts Arcane bolt (6 damage) and Grease (on hit, d6 Dex save or fall over); no melee; bad attitude' };
const spike = { name: 'Spike', proper: true, lvl: 5, hp: 18, range: 'medium', dmg: '8', onHit: { stat: 'Dex', dd: 8, label: 'keep your footing', text: 'He greases the floor under you.', effect: 'prone' }, note: 'Gang leader; Arcane bolt (8 damage) and Grease (d8 Dex save or fall over); stolen grimoire; no melee' };

export const SECTIONS = {
  start: {
    text: [
      'Headmistress Grimble of the Collegium Arcana is a tall woman with a short temper and a hat like a church spire. “My grimoire,” she says. “Three hundred years of spells, and a pressed flower from my first teaching post. Taken by Spike Wimbledon and his gang, who were supposed to be in detention. The worst pupils this school has had since a boy called Snoad. They are in Muttering, extorting shopkeepers.” She sniffs. “The inspectors come on Friday. If they find the school’s grimoire is missing, they will close us down. Bring it back. Bring them back, if you can. I have a detention room waiting.”',
    ],
    on: [{ flag: 'snoadClue' }, { gold: 40, msg: 'She gives you 40GP for expenses, and a detention slip, signed.' }, { item: 'slip' }], onceOnly: true,
    choices: [{ text: 'Go to Muttering', to: 'muttering' }],
  },
  muttering: {
    text: (c) => [
      'Muttering is a nervous little market town. Every shop window has a scorch mark in it, and a sign that says PAID. The shopkeepers look at you, and then at the old bell foundry at the end of the high street, where green sparks fly from the chimney.',
      c.flags.knowsMum ? 'The baker’s, where Mrs Wimbledon works, is on the corner.' : '',
    ].filter(Boolean),
    choices: [
      { text: 'Talk to the shopkeepers', test: { stat: 'Cha', dd: 6, skill: ['social'] },
        crit: { text: 'The shopkeepers like you so much that the ironmonger gives you a discount on nothing in particular, and the greengrocer gives you an apple, and the baker’s boy follows you round all afternoon.', effects: [{ heal: 'd4' }] },
        critFail: { text: 'You ask the shopkeepers about the wizards, loudly, in the street, in front of the foundry, which has very good acoustics.' },
        pass: 'shopkeepers', fail: 'shopkeepers_scared', show: { notFlag: 'askedShops' } },
      { text: 'Go to the baker’s', to: 'baker', show: { flag: 'knowsMum', notFlag: 'mumComing' } },
      { text: 'Go to the bell foundry', to: 'foundry' },
      { text: 'Give up and go back to the Collegium', to: 'headmistress' },
    ],
  },
  shopkeepers: {
    on: [{ flag: 'askedShops' }, { flag: 'knowsMum' }],
    text: ['The ironmonger tells you there are six of them, and that they don’t like to get close: wizards never do. The greengrocer tells you they’re just kids, really, and bored. The baker’s boy, very quietly, tells you that Spike Wimbledon’s mother works at the bakery on the corner, and doesn’t know what her son is up to. “She thinks he’s at school,” he says. “Doing well.”'],
    choices: [{ text: 'Back to the high street', to: 'muttering' }],
  },
  shopkeepers_scared: {
    on: [{ flag: 'askedShops' }],
    text: ['The shopkeepers won’t talk. They look at the foundry, and then at their scorched windows, and shut their doors.'],
    choices: [{ text: 'Back to the high street', to: 'muttering' }],
  },
  baker: {
    text: ['Mrs Wimbledon is a small, floury woman who could knead a cow into a loaf. She is very proud of her son. “Top of his class, my Simon,” she says. “Studying hard at the Collegium. He doesn’t get home much.” She beams at you. Behind her, through the window, green sparks fly from the foundry chimney.'],
    choices: [
      { text: 'Tell her what her son is really doing, and take her to see', test: { stat: 'Cha', dd: 6, skill: ['social'], profs: ['Cleric', 'Missionary', 'Envoy'], why: 'you know how to break bad news' },
        crit: { text: 'You tell her so plainly that she goes white, and then red, and then gives you a loaf for your trouble, still hot. It is the best bread in the county, and you can tell.', effects: [{ heal: 'd6' }] },
        critFail: { text: 'You tell her that her son is running an extortion racket. She says that’s impossible, because he’s top of his class, and racketeers never are.' },
        pass: 'mum_coming', fail: 'mum_denies' },
      { text: 'Leave her be', to: 'muttering' },
    ],
  },
  mum_denies: {
    text: ['Mrs Wimbledon won’t hear a word of it. Her Simon? Never. She throws you out of the shop with a stale baguette, which hurts.'],
    on: [{ damage: '1', from: 'A baguette' }],
    choices: [{ text: 'Back to the high street', to: 'muttering' }],
  },
  mum_coming: {
    on: [{ flag: 'mumComing' }],
    text: ['Mrs Wimbledon goes quiet. She takes off her apron, folds it, and picks up her rolling pin. “Show me,” she says.'],
    choices: [{ text: 'Go to the foundry together', to: 'foundry' }],
  },
  foundry: {
    text: (c) => [
      'The old bell foundry is a tall brick barn with a chimney and a broken bell lying in the yard. A lookout in a pointed hat sits on the bell, practising sparks.',
      c.flags.lookoutGone ? 'The lookout has gone.' : 'He sees you, and slides off the bell with his wand out. “Protection money,” he says. “Twenty gold. Or you’ll need protecting.”',
      c.flags.mumComing ? 'Mrs Wimbledon stands beside you, holding her rolling pin.' : '',
    ].filter(Boolean),
    choices: [
      { text: 'Let Mrs Wimbledon go in first', to: 'mum', show: { flag: 'mumComing' } },
      { text: 'Pay him (20GP)', to: 'inside', if: { gold: 20 }, effects: [{ gold: -20 }, { flag: 'lookoutGone' }], show: { notFlag: 'lookoutGone' } },
      { text: 'Hand him the Headmistress’s detention slip', to: 'slip', if: { item: 'slip' }, show: { notFlag: 'lookoutGone' } },
      { text: 'Blow your watchman’s whistle like a truant officer', to: 'whistle', if: { item: 'whistle' }, show: { notFlag: 'lookoutGone' } },
      { text: 'Cast Invisibility on yourself and walk straight past him', cast: 'invisibility', pass: 'inside', fail: 'lookout_fight', show: { notFlag: 'lookoutGone' } },
      { text: 'Cast Command on him: “Go home”', cast: 'command', pass: 'lookout_sent', fail: 'lookout_fight', show: { notFlag: 'lookoutGone' } },
      { text: 'Deal with him', to: 'lookout_fight', show: { notFlag: 'lookoutGone' } },
      { text: 'Go in', to: 'inside', show: { flag: 'lookoutGone' } },
    ],
  },
  slip: {
    on: [{ flag: 'lookoutGone' }, { lose: 'slip' }, { flag: 'oneInDetention' }],
    text: ['The lookout reads the detention slip, and the colour drains out of him. It has the Headmistress’s signature on it, and it has his name on it, because she wrote it in advance. He hands you his wand and walks off towards the Collegium without a word, dragging his feet.'],
    choices: [{ text: 'Go in', to: 'inside' }],
  },
  whistle: {
    on: [{ flag: 'whistled' }, { flag: 'lookoutGone' }, { flag: 'gangThinned' }],
    text: ['You blow a long blast on your whistle and shout “TRUANCY!” The lookout drops his wand and runs. So, through the back door, do two more pointed hats. That leaves three inside, and they are very nervous.'],
    choices: [{ text: 'Go in', to: 'inside' }],
  },
  lookout_fight: {
    text: ['The lookout raises his wand and grins, which is a mistake, because it means you know exactly when he’s going to cast.'],
    fight: { outdoors: true, monsters: [{ ...delinquent, name: 'Lookout' }], distance: 1, win: 'lookout_down', flee: { to: 'muttering', label: 'Back off down the high street' } },
  },
  lookout_down: {
    on: [{ flag: 'lookoutGone' }],
    text: ['The lookout sits down on the broken bell and starts to cry. He is about fourteen.'],
    choices: [{ text: 'Go in', to: 'inside' }],
  },
  inside: {
    text: (c, visits) => visits > 1 ? [
      'The gang are waiting for you this time, wands out, with the grimoire chained on the workbench behind them. “The grown-up’s back,” says Spike. “Brave. Or thick.”',
    ] : [
      `Inside the foundry, ${c.flags.gangThinned ? 'three' : 'five'} teenage wizards in pointed hats lounge on piles of stolen goods, making things float and setting fire to them. On a workbench at the back, chained shut and glowing, lies a fat leather book: the grimoire. Leaning on it is their leader, Spike, who has a wand in each hand and a moustache he is trying very hard to grow.`,
      '“Oh, look,” says Spike. “A grown-up.”',
    ],
    choices: [
      { text: 'Tell them they’re all in detention', test: { stat: 'Cha', dd: 10, skill: ['social'], profs: ['Cleric', 'Missionary'], why: 'you have an air of authority', mods: [{ if: { flag: 'oneInDetention' }, dd: 8 }] },
        crit: { text: 'You say it in a voice so like a headmistress that two of them burst into tears, one puts his hand up, and Spike hands you a bag of their takings, without being asked.', effects: [{ gold: 30 }] },
        critFail: { text: 'You tell them they’re all in detention. Spike asks who’s going to supervise it. You say you are. They have a good laugh about that.' },
        pass: 'surrender', fail: 'gang_fight' },
      { text: 'Offer them something better to do', test: { stat: 'Cha', dd: 8, skill: ['lying', 'social'], profs: ['Envoy'], why: 'you know what bored people want' },
        crit: { text: 'You make honest work sound so dishonest that they are hooked at once, and Spike asks if you are hiring, and what the pay is like, and whether there’s a hat.' },
        critFail: { text: 'You offer them something better to do, and start listing your ideas. The first one is homework.' },
        pass: 'better_offer', fail: 'gang_fight', show: { notFlag: 'offered' } },
      { text: 'Throw your voice so it sounds like the Headmistress outside', cast: 'voice', pass: 'surrender', fail: 'gang_fight' },
      { text: 'Cast Choreomania on them, and march them out while they dance', cast: 'choreomania', pass: 'danced', fail: 'gang_fight' },
      { text: 'Cast Embolden on yourself, and loom over them like a headmistress', cast: 'embolden', pass: 'loomed', fail: 'gang_fight', critFail: 'humbled_self' },
      { text: 'Cast Humble on Spike, in front of his gang', cast: 'humble', pass: 'spike_humbled', fail: 'gang_fight', critFail: 'spike_emboldened' },
      { text: 'Fight', to: 'gang_fight' },
    ],
  },
  better_offer: {
    on: [{ flag: 'offered' }],
    text: ['You tell them that extortion is small-time, and that the real money is in exams: sitting them for other people. Spike thinks about it. “That’s actually clever,” he says. “But we’d need the grimoire for that.” He looks at you. “Prove you’re serious. Beat me.”'],
    choices: [{ text: 'Fight Spike alone', to: 'spike_fight' }],
  },
  mum: {
    on: [{ flag: 'mumDone' }],
    text: (c) => [`Mrs Wimbledon walks into the foundry. The sparks stop. ${c.flags.gangThinned ? 'Three' : 'Five'} teenage wizards freeze. Spike drops both wands. “SIMON WIMBLEDON,” says his mother, in a voice that has kneaded ten thousand loaves. “WHAT. IS. THIS.”`, 'It is all over in less than a minute. They go quietly, in a line, holding hands, with Mrs Wimbledon at the back with her rolling pin. Spike carries the grimoire himself.'],
    choices: [{ text: 'Follow them to the Collegium', to: 'collegium' }],
  },
  surrender: {
    on: [{ flag: 'surrendered' }],
    text: ['Something in your voice reminds them of every teacher they ever had. They look at each other. They look at the floor. One by one, the wands go down, and Spike unchains the grimoire and hands it to you without looking at you. “Can we at least walk back on our own?” he says. “Not in a line?”'],
    choices: [{ text: 'March them back to the Collegium, in a line', to: 'collegium' }],
  },
  gang_fight: {
    text: ['Two of the gang step forward with their wands up, while the rest hang back and jeer. The floor goes slick with Grease, and the air fills with bolts.'],
    fight: {
      monsters: [delinquent, delinquent],
      distance: 1, win: 'spike_fight', flee: { to: 'muttering', label: 'Run for it' },
      special: [
        { label: 'Hold up your hand mirror and bounce a bolt back', if: { item: 'mirror' }, flag: 'mirrorBolt', test: { stat: 'Dex', dd: 6, skill: 'defend:ranged' }, text: 'The bolt hits your mirror and comes straight back at the wizard who cast it.', failText: 'You get the angle wrong, and the bolt takes the skin off your knuckles instead.', dmg: '6' },
        { label: 'Throw a bucket of water on the Grease', if: { item: 'bucket' }, flag: 'degreased', text: 'The Grease turns to soapy foam. Two wizards slip in it themselves.', stun: 1 },
      ],
    },
  },
  spike_fight: {
    text: (c) => [c.flags.offered ? 'Spike rolls up his sleeves. “No hard feelings,” he says, and greases the floor under you.' : 'Spike steps over his gang, both wands raised. “Right,” he says. “My turn.”'],
    fight: {
      monsters: [spike], distance: 1, win: 'spike_down', flee: { to: 'muttering', label: 'Run for it' },
      special: [{ label: 'Hold up your hand mirror and bounce a bolt back', if: { item: 'mirror' }, flag: 'mirrorSpike', test: { stat: 'Dex', dd: 6, skill: 'defend:ranged' }, text: 'The bolt hits your mirror and goes straight back into Spike’s moustache.', failText: 'You get the angle wrong, and the bolt takes the skin off your knuckles instead.', dmg: '8' }],
    },
  },
  spike_down: {
    on: [{ flag: 'spikeDown' }],
    text: ['Spike sits down on the floor, holding his singed moustache. The gang look at him, and at you, and put their wands away. The grimoire sits on the workbench, chained and glowing.'],
    choices: [
      { text: 'Take the grimoire and march them all back to the Collegium', to: 'collegium', effects: [{ flag: 'surrendered' }] },
      { text: 'Take the grimoire and sell it to the highest bidder instead', to: 'sold', show: { flag: 'offered' } },
    ],
  },
  sold: {
    on: [{ flag: 'grimoireSold' }],
    text: ['There’s a man in the next town who buys books with chains on them and doesn’t ask why. He pays very well. Spike watches you go, with something like respect.'],
    choices: [{ text: 'Leave town', to: 'headmistress' }],
  },
  collegium: {
    text: (c) => [
      'You get back to the Collegium Arcana on Thursday afternoon, a day ahead of the inspectors, and find a black coach in the yard with the royal arms on its door. The inspectors have come a day early, on purpose, to catch the school with its hat off.',
      'Headmistress Grimble meets you at the gate, looking as if she has been holding her breath since breakfast. “They’re in the east wing, counting the spoons,” she says. “I told them my grimoire was on my desk. I’m an optimist. My study is in the west wing, and the only way there is the Long Gallery, which they’ll be walking along in about ten minutes. I have to go back and show them the privies.” She looks at the glowing book. “Put it on my desk. Don’t let them see you with it.”',
      c.flags.mumDone
        ? 'Spike hands you the grimoire. Mrs Wimbledon takes the gang off round the kitchen stairs to the detention room without being asked, and leaves you her basket of buns, which she brought because she always does.'
        : `Grimble looks at the gang. “And them in the detention room, next door to my study,” she says. “Not wandering about in pointed hats with a stolen grimoire.” She goes. Behind you, ${c.flags.gangThinned ? 'three' : 'five'} teenage wizards start whispering.`,
      c.flags.oneInDetention ? 'Through a window, you can see the lookout you sent ahead, alone in the detention room, writing lines very slowly.' : '',
    ].filter(Boolean),
    choices: [{ text: 'Go along the Long Gallery', to: 'gallery' }],
  },
  gallery: {
    text: (c) => [
      'The Long Gallery runs between the two wings: a hundred yards of former headmistresses in oils, all of them disapproving. Halfway along it, ten minutes early, is the Chief Inspector: a thin grey man with a tape measure, measuring the dust on a frame, while his two assistants write down what he says. The grimoire glows under your arm like a lantern in a coal cellar.',
      c.flags.mumDone ? '' : 'Behind you, the gang shuffle and nudge each other. One of them is trying very hard not to laugh.',
    ].filter(Boolean),
    choices: [
      { text: 'Offer the inspectors Mrs Wimbledon’s buns, with the grimoire under the basket', to: 'buns', show: { flag: 'mumDone' } },
      { text: 'Ask the gang to cause a diversion in the east wing', test: { stat: 'Cha', dd: 8, skill: ['social'], profs: ['Envoy'], why: 'you know what bored people want', mods: [{ if: { flag: 'offered' }, dd: 6 }] },
        crit: { text: 'You put it so well that Spike salutes, and asks whether he can put “diversions” on his references.' },
        critFail: { text: 'You ask the gang for a small diversion. Spike asks how small. You say “Don’t show off.” That is the wrong thing to say to Spike.' },
        pass: 'diversion', fail: 'diversion_fire', show: { notFlag: 'mumDone' } },
      { text: 'Roll the grimoire up in your bedroll and carry it past like luggage', if: { item: 'tent' }, test: { stat: 'Dex', dd: 6, skill: ['skulduggery'], mods: [{ if: { notFlag: 'mumDone' }, dd: 8 }] },
        crit: { text: 'You stroll past with your bedroll on your shoulder, and the Chief Inspector steps aside for you, and apologises.' },
        critFail: { text: 'You carry the bedroll past the inspectors. It glows through the canvas, and hums.' },
        pass: 'unseen', fail: 'caught' },
      { text: 'Tuck the grimoire under your coat and walk past', test: { stat: 'Dex', dd: 10, skill: ['skulduggery'], mods: [{ if: { notFlag: 'mumDone' }, dd: 12 }] },
        crit: { text: 'You walk past so naturally that one of the assistants nods to you, and the other asks you the way to the privies.' },
        critFail: { text: 'You walk past with the grimoire under your coat. Your coat glows. So, as he looks up, do the Chief Inspector’s spectacles.' },
        pass: 'unseen', fail: 'caught' },
      { text: 'Forge yourself an inspector’s pass with your quill, and walk past as one of them', if: { item: 'quill' }, test: { stat: 'Int', dd: 8, skill: ['skulduggery'], profs: ['Envoy'], why: 'you know what officials want to see' },
        crit: { text: 'Your pass is so convincing that the Chief Inspector asks to see it again, and makes a note of the format.' },
        critFail: { text: 'You write yourself a beautiful pass, and sign it “Inspector”, which is not a name.' },
        pass: 'bluffed', fail: 'caught' },
      { text: 'Tell them you’re a fourth inspector, here to inspect the grimoire', test: { stat: 'Cha', dd: 10, skill: ['lying'], profs: ['Envoy'], why: 'you can talk your way into anywhere' },
        crit: { text: 'You are so convincing that the Chief Inspector asks your opinion of the spoons.' },
        critFail: { text: 'You tell them you’re an inspector. The Chief Inspector asks which department. You say “Books.”' },
        pass: 'bluffed', fail: 'caught' },
      { text: 'Cast Shroud on the grimoire, so it gives off darkness instead', cast: 'shroud', pass: 'shrouded', fail: 'caught', critFail: 'shroud_glare' },
      { text: 'Throw your voice down the east wing: “Inspector! The privies!”', cast: 'voice', pass: 'voiced', fail: 'caught' },
      { text: 'Cast Command on the Chief Inspector: “Inspect the ceiling”', cast: 'command', pass: 'commanded', fail: 'caught' },
      { text: 'Cast Invisibility on yourself and the book, and walk past', cast: 'invisibility', pass: 'invisible', fail: 'caught' },
    ],
  },
  buns: {
    text: ['The inspectors have been counting spoons since five o’clock this morning, and nobody has offered them so much as a biscuit. They gather round the basket like pigeons. You leave it with them, and walk on down the gallery with the grimoire, and none of them looks up.'],
    choices: [{ text: 'Go on to the Headmistress’s study', to: 'study' }],
  },
  diversion: {
    on: [{ flag: 'gangGone' }],
    text: ['The gang slip off towards the east wing. A minute later there is a bang, a cloud of green sparks out of an upstairs window, and a voice shouting “FIRE DRILL!” The inspectors run past you towards it, clipboards first. Spike does a very good fire drill. He has caused several.'],
    choices: [{ text: 'Go on to the Headmistress’s study', to: 'study' }],
  },
  diversion_fire: {
    on: [{ flag: 'gangGone' }, { flag: 'labFire' }],
    text: ['The gang slip off towards the east wing. A minute later the chemistry laboratory goes up like a firework factory, which, it turns out the following morning, is more or less what it was. The inspectors run past you towards it. You have a clear run to the study. Nobody else in the Collegium has a clear run of anything.'],
    choices: [{ text: 'Go on to the Headmistress’s study', to: 'study' }],
  },
  unseen: {
    text: (c) => [c.flags.mumDone ? 'Nobody looks twice at you. Inspectors don’t inspect people; they inspect things.' : 'Nobody looks twice at you. The gang trail past after you, being pupils, which the inspectors expect, and which they write down.'],
    choices: [{ text: 'Go on to the Headmistress’s study', to: 'study' }],
  },
  bluffed: {
    text: ['The Chief Inspector looks at you over his spectacles, and then at the grimoire. “Carry on,” he says, and goes back to the dust. One of the assistants writes down that you were there, and spells it wrong.'],
    choices: [{ text: 'Go on to the Headmistress’s study', to: 'study' }],
  },
  shrouded: {
    text: ['The grimoire stops glowing and starts giving off a small, gloomy patch of darkness, like a hole in the afternoon. In a gallery full of disapproving portraits, nobody notices one more gloomy thing. You walk past the inspectors in it.'],
    choices: [{ text: 'Go on to the Headmistress’s study', to: 'study' }],
  },
  shroud_glare: {
    text: ['Your god scorns you. Instead of darkness, the grimoire gives off a blaze of light, and every portrait in the Long Gallery is lit up as if for a coronation. So are you. The Chief Inspector shades his eyes and looks straight at you.'],
    choices: [{ text: 'Brazen it out', to: 'caught' }],
  },
  voiced: {
    text: ['“Inspector! Inspector! The privies!” calls the east wing, in a voice of real anguish. The Chief Inspector rolls up his tape measure. The privies are on his list. He goes to see, at a dignified run, with his assistants behind him.'],
    choices: [{ text: 'Go on to the Headmistress’s study', to: 'study' }],
  },
  commanded: {
    text: ['“Inspect the ceiling,” you say. The Chief Inspector tips his head back and studies the ceiling, crack by crack, and his assistants write down every one. You walk underneath them. The Collegium will have to have its ceiling done, but not today.'],
    choices: [{ text: 'Go on to the Headmistress’s study', to: 'study' }],
  },
  invisible: {
    text: (c) => [c.flags.mumDone ? 'You and the grimoire vanish. You walk past the inspectors close enough to read their notes. They have given the spoons a B.' : 'You and the grimoire vanish. The gang walk past the inspectors on their own, looking innocent, which fools nobody, but they aren’t carrying anything, so it doesn’t matter.'],
    choices: [{ text: 'Go on to the Headmistress’s study', to: 'study' }],
  },
  caught: {
    text: (c) => [`The Chief Inspector looks up from his frame and sees a scumbag in his gallery with a glowing book under one arm${c.flags.mumDone ? '' : ` and ${c.flags.gangThinned ? 'three' : 'five'} teenage wizards behind them`}. “And what,” he says, “is that?”`],
    choices: [
      { text: 'Tell him it’s just back from being rebound', test: { stat: 'Cha', dd: 8, skill: ['lying'], profs: ['Envoy'], why: 'you can talk your way into anywhere' },
        crit: { text: 'You tell him it’s back from the binder’s so smoothly that he asks for the binder’s address, and you give him one.' },
        critFail: { text: 'You tell him it’s just back from being rebound. He asks why it’s still in chains. You say it bites.' },
        pass: 'bluffed', fail: 'noted' },
      { text: 'Throw pocket sand in his spectacles, and keep walking', if: { item: 'pocketsand' }, effects: [{ lose: 'pocketsand' }], to: 'sanded' },
      { text: 'Hand it over, and let him write it down', to: 'noted' },
    ],
  },
  sanded: {
    text: ['The Chief Inspector takes off his spectacles to clean them, and his assistants hold out handkerchiefs, and by the time all three of them can see again, there is nobody in the Long Gallery but the portraits. In his report, under “Long Gallery”, he writes: SAND.'],
    choices: [{ text: 'Go on to the Headmistress’s study', to: 'study' }],
  },
  noted: {
    on: [{ flag: 'noted' }],
    text: ['The Chief Inspector writes it down. Then he writes down the chain, and the glow, and you. “Grimoire,” he reads back, “found in transit, in the hands of a person of no fixed scruples.” Then he hands it back to you and lets you carry on to the study, because the study is next on his list anyway, and he wants to see where it goes.'],
    choices: [{ text: 'Go on to the Headmistress’s study', to: 'study' }],
  },
  study: {
    text: (c) => [
      'Headmistress Grimble’s study is tall and narrow, like its owner. You put the grimoire on her desk, square in the middle. Its chain falls open with a click, and the glow dies down to a contented hum, like a cat in its own basket.',
      c.flags.mumDone ? 'Through the connecting door, in the detention room, the gang are already writing lines under the eye of Mrs Wimbledon.'
        : c.flags.gangGone ? 'A few minutes later the gang come in through the connecting door from the detention room, smelling of smoke, and sit down to write their lines without being asked. Spike looks very pleased with himself.'
          : 'You herd the gang through the connecting door into the detention room, give them a quill each, and close the door on them.',
      'Down the corridor, you can hear the inspectors coming.',
    ],
    choices: [{ text: 'Let them inspect', to: 'headmistress' }],
  },
  headmistress: {
    end: 'victory',
    on: [
      { if: { any: [{ flag: 'mumDone' }, { flag: 'surrendered' }], none: [{ flag: 'noted' }, { flag: 'labFire' }] }, gold: 300, uncapped: true, msg: 'Headmistress Grimble pays 300GP.' },
      { if: { flag: 'labFire' }, gold: 200, uncapped: true, msg: 'Headmistress Grimble pays 300GP, less 100GP towards a new chemistry laboratory.' },
      { if: { flag: 'noted' }, gold: 150, uncapped: true, msg: 'Headmistress Grimble pays 150GP. “Half,” she says. “For being seen.”' },
      { if: { flag: 'grimoireSold' }, gold: 450, uncapped: true, msg: 'The man in the next town pays 450GP for the grimoire.' },
    ],
    text: (c) => [
      c.flags.noted ? `The inspectors find the grimoire on the Headmistress’s desk, where they watched you put it, and ${c.flags.gangThinned ? 'three' : 'five'} delinquent wizards in the detention room${c.flags.mumDone ? ', under the eye of a small floury woman with a rolling pin' : ', where they watched them go'}. Their report says the Collegium Arcana is “in order, recently”. It is put on probation for a year, and the Headmistress has to write lines of her own: a hundred pages of them, explaining.`
        : c.flags.mumDone ? `The inspectors open the Headmistress’s study to find the grimoire on her desk, and next door ${c.flags.gangThinned ? 'three' : 'five'} delinquent wizards writing lines under the eye of a small floury woman with a rolling pin. Their report calls the Collegium “a model of discipline”. The Headmistress gives Mrs Wimbledon a job.`
          : c.flags.surrendered ? `The inspectors open the Headmistress’s study to find the grimoire on her desk, and next door ${c.flags.gangThinned ? 'three' : 'five'} delinquent wizards in detention. They are very impressed. The Headmistress takes all the credit.${c.flags.labFire ? ' The chemistry laboratory is still smoking. The report calls it “a lively teaching environment”.' : ''}`
            : c.flags.grimoireSold ? 'The inspectors arrive a day early, find no grimoire, and close the Collegium. Its pupils are sent home. In Muttering, a gang of young wizards starts a new business sitting other people’s exams.'
              : 'The inspectors arrive a day early, find no grimoire, and close the Collegium. Headmistress Grimble does not pay you, and puts you on a list.',
      `You leave Muttering with ${c.flags.homeGold ? `${c.flags.homeGold} gold` : 'nothing but the clothes you stand up in'}.`,
    ],
  },
  lookout_sent: {
    on: [{ flag: 'lookoutGone' }],
    text: ['“Go home,” you say. The lookout’s face goes blank, and he turns round and walks off up the high street towards home, wand in his pocket, without a word. He doesn’t look back.'],
    choices: [{ text: 'Go in', to: 'inside' }],
  },
  danced: {
    on: [{ flag: 'surrendered' }],
    text: ['The gang start to dance: a horrible, jerking, knees-up sort of dance that none of them can stop, and all of them will remember at every party for the rest of their lives. You dance them out of the foundry and down the high street in a line, with the grimoire under your arm. Muttering comes out to watch. Muttering has not had such a good day in years.'],
    choices: [{ text: 'Dance them back to the Collegium', to: 'collegium' }],
  },
  loomed: {
    on: [{ flag: 'surrendered' }],
    text: ['You grow to twice your size, hunched under the foundry roof, and look down at them over imaginary spectacles. Nobody says a word. One by one, the wands go down, and Spike unchains the grimoire and hands it up to you without looking at you.'],
    choices: [{ text: 'March them back to the Collegium, in a line', to: 'collegium' }],
  },
  humbled_self: {
    text: ['Your god scorns you. Instead of doubling, you shrink to a quarter of your size. A ring of teenage wizards look down at you. There is a short silence, and then a great deal of laughter, and then the wands come up.'],
    choices: [{ text: 'Fight', to: 'gang_fight' }],
  },
  spike_humbled: {
    on: [{ flag: 'surrendered' }],
    text: ['Spike shrinks to a quarter of his size, in the middle of a sentence about how nobody tells him what to do. His gang look down at him. Somebody laughs. Then they all do. By the time he’s back to his proper size, the gang has gone over to you, and the grimoire is under your arm.'],
    choices: [{ text: 'March them all back to the Collegium, in a line', to: 'collegium' }],
  },
  spike_emboldened: {
    text: ['Your god scorns you. Instead of shrinking, Spike grows to twice his size, and bumps his head on the foundry roof. His gang cheer. Spike looks down at you and grins.'],
    choices: [{ text: 'Fight him', to: 'spike_fight' }],
  },
};

export const DEATH_TEXT = [
  'You are killed by a teenager. The teenager is very sorry, and gets detention for it.',
  'Your adventure ends here.',
];
