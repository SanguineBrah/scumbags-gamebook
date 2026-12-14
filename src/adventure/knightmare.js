// KNIGHTMARE — get a riderless armoured warhorse out of a tournament it keeps winning. For a level 3–4 scumbag.

export const META = {
  tier: 4, id: 'knightmare', title: 'Knightmare', levels: '3–4', final: 'prize',
  blurb: 'For three years running, the Grand Tourney at Clatterby has been won by a horse. A big black warhorse in full armour, with nobody on its back, which bows to the crowd, charges like an avalanche and is impeccably polite about it. The rules don’t say a knight has to be riding. Lord Clatterby will pay 250 gold to whoever gets it out of his tournament.',
};

const knightmare = { name: 'The Knightmare', lvl: 4, hp: 16, ap: 4, range: 'engaged', note: 'Riderless armoured warhorse (16 HP, 4 AP); charges like an avalanche; bows first' };

export const SECTIONS = {
  start: {
    text: [
      'Lord Clatterby watches the lists from his pavilion with his head in his hands. Out on the field, a great black horse in black plate armour trots back to its end of the tilt, having knocked another knight clean out of the saddle. It stops, turns to the royal box, and bows, one foreleg forward. The crowd, who have seen this for three years, groan.',
      '“Nobody’s riding it,” says Lord Clatterby. “Nobody’s ever riding it. It turned up three years ago with an empty saddle and a lance strapped on, and it entered itself. It’s won every joust since. It’s polite. It’s unbeatable. The knights won’t come any more. Two hundred and fifty gold, and I don’t care how.”',
    ],
    choices: [
      { text: 'Go and look at the horse in the stables', to: 'stable' },
      { text: 'Ask around the tourney about where it came from', to: 'tents' },
      { text: 'Enter the joust yourself', to: 'lists' },
    ],
  },
  tents: {
    text: (c) => [
      'Among the tents, squires polish armour and grizzled knights drink to forget. Everybody has a theory about the black horse. A farrier says its shoes are the old pattern, forty years out of date. A doddery herald squints at its caparison and says the faded crest is a broken lance on blue.',
      c.flags.knowsDunstan ? '' : 'Nobody knows whose crest that is.',
    ].filter(Boolean),
    choices: [
      { text: 'Look up the crest in the herald’s roll', test: { stat: 'Int', dd: 6, skill: ['analysis', 'languages'], profs: ['Envoy'], why: 'you know your heraldry' },
        crit: { text: 'You find the crest on the first page you open, and the herald is so impressed that he gives you the pie he was saving for the joust.', effects: [{ heal: 'd4' }] },
        critFail: { text: 'You open the herald’s roll, and three hundred years of dust comes out of it, and the herald, who has been looking for his spectacles since spring, finds them in it.' },
        pass: 'herald', fail: 'herald_lost', show: { notFlag: 'knowsDunstan' } },
      { text: 'Buy the grizzled knights a round and ask them (5GP)', to: 'herald', if: { gold: 5 }, effects: [{ gold: -5 }], show: { notFlag: 'knowsDunstan' } },
      { text: 'Go to the almshouse in the village', to: 'almshouse', show: { flag: 'knowsDunstan' } },
      { text: 'Go to the stables', to: 'stable' },
      { text: 'Go to the lists', to: 'lists' },
    ],
  },
  herald_lost: {
    text: ['The herald’s roll is three hundred years of crests, most of them lions. You find nineteen broken lances, all on red. Your eyes give out before you find one on blue.'],
    choices: [{ text: 'Back to the tents', to: 'tents' }],
  },
  herald: {
    on: [{ flag: 'knowsDunstan' }],
    text: ['A broken lance on blue: Sir Dunstan Fairweather, champion of this very tourney forty years ago. “Fell off his horse in the last joust he ever rode,” says a knight with more scars than teeth, “and never got back on. The horse ran off. Dunstan’s in the almshouse down in the village now. He’s ninety, and he can’t walk, but he still asks after his horse.”'],
    choices: [{ text: 'Go to the almshouse', to: 'almshouse' }, { text: 'Back to the tents', to: 'tents' }],
  },
  almshouse: {
    text: (c) => [
      c.flags.dunstanComing
        ? 'Sir Dunstan is waiting at the almshouse door in his chair, in his moth-eaten surcoat, ready.'
        : 'In the almshouse, in a chair by the window, sits a wrinkly little man in a blue surcoat with a broken lance on it, moth-eaten. Sir Dunstan Fairweather. He is watching the tourney flags flying over the hill. “Is he still there?” he says, before you can say anything. “My Thunderclap? I hear things. I hear he’s still riding.”',
    ],
    choices: [
      { text: 'Offer to take him to the tourney', test: { stat: 'Str', dd: 6, skill: ['athletics', 'medicine'], profs: ['Bodyguard'], why: 'you know how to move people' },
        crit: { text: 'You get his chair moving so smoothly that the other old knights in the almshouse ask to come too. You say no, but they cheer him all the way out of the door.' },
        critFail: { text: 'You take hold of the chair and push. The wheel that goes the other way wins.' },
        pass: 'dunstan_comes', fail: 'dunstan_tired', show: { notFlag: 'dunstanComing' } },
      { text: 'Rig up a litter with your pole and a blanket, and carry him', to: 'dunstan_comes', if: { item: 'pole' }, effects: [{ flag: 'litter' }], show: { notFlag: 'dunstanComing' } },
      { text: 'Go back to the tourney', to: 'stable' },
    ],
  },
  dunstan_tired: {
    on: [{ damage: 'd4', from: 'Your back' }],
    text: ['Sir Dunstan is heavier than he looks, and his chair has one wheel that goes the other way. You get him as far as the door. He’s exhausted. So are you. “Again,” he says. “We’ll go again.”'],
    choices: [{ text: 'Try again', to: 'almshouse' }],
  },
  dunstan_comes: {
    on: [{ flag: 'dunstanComing' }],
    text: (c) => [c.flags.litter
      ? 'You lash a blanket to your pole, roll Sir Dunstan into it, and carry him up the hill to the tourney like a bishop, with his dented helm in his lap. He says nothing the whole way. When the tourney comes into sight he grips the edges of the blanket very tightly.'
      : 'You get Sir Dunstan up the hill to the tourney, in his chair, with a blanket over his knees and his dented helm in his lap. He says nothing the whole way. When the tourney comes into sight he grips the arms of the chair very tightly.'],
    choices: [{ text: 'Take him to the lists', to: 'reunion' }],
  },
  reunion: {
    on: [{ flag: 'retired' }],
    text: (c) => [`The black horse is waiting at its end of the lists for the next challenger. It sees Sir Dunstan ${c.flags.litter ? 'on his litter' : 'in his chair'}. It drops its lance. It walks across the field, slowly, through the barrier, which it doesn’t notice, and puts its great armoured head down in Sir Dunstan’s lap. The crowd goes silent. Then somebody starts to clap, and everybody does, and Lord Clatterby blows his nose for a long time.`],
    choices: [{ text: 'Go and collect your fee', to: 'one_more' }],
  },
  one_more: {
    text: ['You’re halfway to Lord Clatterby’s pavilion when Sir Dunstan says, “Wait.” He is looking at the lists, where the herald is calling the final: Sir Giles Thrumpington, the last knight left in the tourney, who has come second to the black horse three years running, and who is now, at last, about to win by default.',
      '“No,” says Sir Dunstan. “Not by default. I never finished my last joust.” He puts his helm on. “Put me on my horse.” Thunderclap lifts his head. Up in the pavilion, Lord Clatterby starts to say something about the rules, then reads them again, and can’t find anything that says a knight can’t be ninety.'],
    choices: [
      { text: 'Help him into the saddle', to: 'mount' },
      { text: 'Talk him out of it', test: { stat: 'Cha', dd: 10, skill: ['social', 'medicine'], profs: ['Cleric', 'Missionary'], why: 'you know how to break bad news' },
        crit: { text: 'You talk to him so gently, about his legs, and his heart, and his horse, that he takes off his helm, and puts it in your hands, and thanks you.' },
        critFail: { text: 'You tell him he’s too old for this. Sir Dunstan has been told he is too old for things every day for thirty years, and has never once listened.' },
        pass: 'stays_down', fail: 'insists' },
    ],
  },
  stays_down: {
    text: ['Sir Dunstan looks at the lists for a long time. “You’re right,” he says at last. “He’s done his share. So have I.” He reaches up and pats Thunderclap’s nose, and Thunderclap lets him. Sir Giles wins by default, and looks disappointed about it.'],
    choices: [{ text: 'Go and collect your fee', to: 'prize' }],
  },
  insists: {
    text: ['Sir Dunstan hears you out. “I’m ninety,” he says. “What’s it going to do? Kill me?” He looks at you. “You can help me up, or you can watch me try it on my own.”'],
    choices: [{ text: 'Help him up', to: 'mount' }],
  },
  mount: {
    text: (c) => [`Thunderclap kneels for him, in the sand, like a camel. Even so, the saddle is a long way up, and Sir Dunstan’s legs gave up years ago.${c.flags.litter ? ' He is still lying on your litter.' : ''}`],
    choices: [
      { text: 'Slide him from the litter straight across into the saddle', to: 'up', show: { flag: 'litter' } },
      { text: 'Rig your rope over the pavilion beam and hoist him up', to: 'up', if: { item: 'rope' } },
      { text: 'Lift him into the saddle', test: { stat: 'Str', dd: 8, skill: ['athletics'], profs: ['Bodyguard'], why: 'you know how to move people' },
        crit: { text: 'You lift him so smoothly that he arrives in the saddle sitting up straight, the way he did forty years ago, and the crowd cheers before anything has happened.' },
        critFail: { text: 'You lift him with a great heave, and put him into the saddle facing the wrong way.' },
        pass: 'up', fail: 'dropped' },
      { text: 'Build him a mounting block out of the pie stall', test: { stat: 'Int', dd: 8, skill: ['analysis'] },
        crit: { text: 'You build the mounting block so well that the pie man asks if he can keep it as a stall, and gives you a pie.', effects: [{ heal: 'd4' }] },
        critFail: { text: 'You build a mounting block out of the pie stall. It is mostly pies.' },
        pass: 'up', fail: 'dropped' },
    ],
  },
  dropped: {
    on: [{ damage: 'd4', from: 'A knight' }],
    text: ['Sir Dunstan gets halfway up and comes back down again, on top of you, in a great deal of chain mail. He lies there for a moment, getting his breath back. “Again,” he says.'],
    choices: [{ text: 'Try again', to: 'mount' }],
  },
  up: {
    on: [{ flag: 'dunstanRides' }],
    text: ['Sir Dunstan sits in the saddle for the first time in forty years, with his dented helm on and a lance strapped under his arm, because his arm won’t hold it up on its own. He is swaying a little. Thunderclap stands very still under him, so as not to make it worse.',
      'At the far end of the lists, Sir Giles lowers his visor and couches his lance. He has waited three years for this, and he does not mean to lose it to a pensioner. If he hits Sir Dunstan square, Sir Dunstan is coming off, and at ninety, you don’t get up again.'],
    choices: [
      { text: 'Manacle his ankles to the stirrups, so he can’t come off', to: 'shackled', if: { item: 'manacles' } },
      { text: 'Glue him into the saddle', to: 'glued_in', if: { item: 'glue' }, effects: [{ lose: 'glue' }] },
      { text: 'Loosen Sir Giles’s girth strap while he’s looking the other way', test: { stat: 'Dex', dd: 8, skill: ['skulduggery'] },
        crit: { text: 'You loosen the girth strap so neatly that you have time to tighten his spurs on backwards as well.' },
        critFail: { text: 'You crouch down by Sir Giles’s horse to loosen the girth strap. Sir Giles, who has been looking the other way, looks down.' },
        pass: 'girth', fail: 'last_tilt' },
      { text: 'Have a quiet word with Sir Giles about how this is going to look', test: { stat: 'Cha', dd: 10, skill: ['social', 'lying'], profs: ['Envoy'], why: 'you can talk to anybody' },
        crit: { text: 'You put it to him so well that Sir Giles lifts his visor and goes over to shake Sir Dunstan’s hand before the charge, and the crowd loves him for it.' },
        critFail: { text: 'You tell Sir Giles that knocking a ninety-year-old off his horse in front of the whole county won’t look good. Sir Giles says it will look like winning.' },
        pass: 'giles_gentle', fail: 'last_tilt' },
      { text: 'Cast Galvanise on Thunderclap', cast: 'galvanise', pass: 'thunder_galv', fail: 'last_tilt', critFail: 'thunder_calm' },
      { text: 'Cast Trip on Sir Giles’s horse as it charges', cast: 'trip', pass: 'giles_tripped', fail: 'last_tilt' },
      { text: 'Stand at the barrier and shout the timing for him', to: 'last_tilt' },
    ],
  },
  last_tilt: {
    text: ['The trumpet blows. Sir Giles comes down the lists at full gallop. Thunderclap comes the other way, steady as a church, with Sir Dunstan swaying on his back and the lance tip wandering about like a conductor’s baton. Sir Dunstan can’t see a thing through his helm. He is listening for you.'],
    choices: [{ text: 'Shout “NOW!”', test: { stat: 'Wis', dd: 10, skill: ['attack:melee'], profs: ['Sellsword', 'Pit fighter', 'Bodyguard'], why: 'you know how to hit something coming at you', mods: [{ if: { flag: 'fed' }, dd: 8 }] },
      crit: { text: 'You shout at exactly the right moment, and Sir Dunstan’s lance comes up as if it were forty years ago, and the herald, who was there forty years ago, bursts into tears.' },
      critFail: { text: 'You shout “NOW!” a little early. Sir Dunstan, who was always obedient, lowers his lance and charges the barrier.' },
      pass: 'dunstan_wins', fail: 'dunstan_falls' }],
  },
  shackled: {
    on: [{ flag: 'dunstanWon' }],
    text: ['You manacle Sir Dunstan’s ankles to his stirrups. Sir Giles hits him square, at full gallop, with a crack like a tree coming down, and Sir Dunstan goes back flat in the saddle, and forward again, and stays exactly where he is. Sir Giles, who was expecting him to leave, is not braced for Sir Dunstan’s lance arriving a moment later, and leaves instead.'],
    choices: [{ text: 'Go and collect your fee', to: 'prize' }],
  },
  glued_in: {
    on: [{ flag: 'dunstanWon' }],
    text: ['You glue Sir Dunstan into the saddle. Sir Giles hits him square, at full gallop, and Sir Dunstan bends back like a reed, and comes up again, still glued, with his lance still level. It takes Sir Giles under the chin. It takes Sir Dunstan two days to get out of the saddle afterwards, and he says it was worth it.'],
    choices: [{ text: 'Go and collect your fee', to: 'prize' }],
  },
  girth: {
    on: [{ flag: 'dunstanWon' }],
    text: ['Sir Giles comes down the lists at full gallop. Halfway along, his saddle comes down the lists without him, and he sits in the sand, holding his lance, watching it go. Thunderclap trots past him with Sir Dunstan on top, and Sir Dunstan, who can’t see a thing through his helm, taps him on the head with his lance as he goes by. It counts.'],
    choices: [{ text: 'Go and collect your fee', to: 'prize' }],
  },
  giles_gentle: {
    on: [{ flag: 'dunstanWon' }],
    text: ['Sir Giles looks at Sir Dunstan for a long time. Then he lifts his visor, rides to the barrier and bows to him from the saddle. When the trumpet goes, he comes down the lists at a respectful canter, with his lance aimed politely wide, and Sir Dunstan’s lance takes him in the middle of the shield and puts him on the ground. He lies there, smiling, with the wind knocked out of him. He has never been so pleased to come second.'],
    choices: [{ text: 'Go and collect your fee', to: 'prize' }],
  },
  thunder_galv: {
    on: [{ flag: 'dunstanWon' }],
    text: ['Unholy vigour floods into Thunderclap. Steam comes out of his visor. He goes down the lists like the black horse of forty years ago, so fast that Sir Giles’s lance is still coming down when Sir Dunstan’s arrives. Sir Giles goes over his horse’s tail. Sir Dunstan doesn’t even sway.'],
    choices: [{ text: 'Go and collect your fee', to: 'prize' }],
  },
  thunder_calm: {
    on: [{ flag: 'dunstanFell' }],
    text: ['Your god scorns you. Instead of vigour, a great peace comes over Thunderclap. He trots halfway down the lists, stops, and starts eating the grass under the barrier. Sir Giles, who is already at full gallop, can’t stop, and takes Sir Dunstan out of the saddle like a cork out of a bottle. Thunderclap looks up, sees him go, and gets there first. Sir Dunstan lands across his neck like a sack of flour, and is lowered, gently, into the sand, where he lies laughing. “Fell off again,” he says.'],
    choices: [{ text: 'Go and collect your fee', to: 'prize' }],
  },
  giles_tripped: {
    on: [{ flag: 'dunstanWon' }],
    text: ['Sir Giles’s horse folds up under him halfway down the lists, and Sir Giles goes on without it, and arrives at Sir Dunstan’s end on his front, just in time to meet Sir Dunstan’s lance coming the other way. It counts.'],
    choices: [{ text: 'Go and collect your fee', to: 'prize' }],
  },
  dunstan_wins: {
    on: [{ flag: 'dunstanWon' }],
    text: ['Sir Dunstan’s lance comes up, steady as a rail, at exactly the right moment, and takes Sir Giles in the middle of his shield, and Sir Giles goes over the back of his horse and lands in the sand. Thunderclap trots to the end of the lists, turns, and bows to the royal box, one foreleg forward. This time, there is somebody on his back to bow with him.'],
    choices: [{ text: 'Go and collect your fee', to: 'prize' }],
  },
  dunstan_falls: {
    on: [{ flag: 'dunstanFell' }],
    text: ['Sir Giles’s lance takes Sir Dunstan square, and he leaves the saddle like a cork out of a bottle. But Thunderclap has been waiting forty years for this exact moment. He turns under him and catches him across his neck like a sack of flour, and lowers him, gently, into the sand. Sir Dunstan lies there, looking at the sky, laughing. “Fell off again,” he says. “Forty years, and I still can’t stay on.”'],
    choices: [{ text: 'Go and collect your fee', to: 'prize' }],
  },
  stable: {
    text: (c) => [
      c.flags.armourOff
        ? 'In the stables, the black horse stands in the end stall. Its armour hangs on the wall, and it looks smaller and older without it. It turns its head to look at you, and dips it, politely.'
        : 'In the stables, the black horse stands in the end stall in its armour. It never takes it off. It turns its head to look at you through the eye-holes of its chanfron, and dips its head, politely.',
      c.flags.armourOff ? '' : 'Its armour is held on by forty-year-old straps and rust.',
    ],
    choices: [
      { text: 'Give it your rations', to: 'oats', if: { item: 'rations' }, show: { notFlag: 'fed' } },
      { text: 'Dress the sore under its armour with your healer’s kit', to: 'dressed', if: { item: 'healerskit' }, show: { notFlag: 'fed' } },
      { text: 'Cast Heal on the sore under its armour', cast: 'heal', pass: 'healed', fail: 'stable', critFail: 'harmed', show: { notFlag: 'fed' } },
      { text: 'Unbuckle its armour while it trusts you', test: { stat: 'Dex', dd: 8, skill: ['skulduggery'], mods: [{ if: { anyItem: ['tools', 'prybar'] }, dd: 4 }] },
        crit: { text: 'The buckles come undone in your hands one after another, as if the armour has been waiting for somebody to ask. In the bottom of the stall, you find the purse a squire must have dropped three years ago.', effects: [{ gold: 15 }] },
        critFail: { text: 'You unbuckle the first strap, and the whole chanfron drops off onto your foot. The horse stands there bare-faced, mortified.' },
        pass: 'armour_off', fail: 'stable_kick', show: { flag: 'fed', notFlag: 'armourOff' } },
      { text: 'Show it its reflection in your hand mirror', to: 'mirror', if: { item: 'mirror' }, show: { notFlag: 'mirrored' } },
      { text: 'Glue its shoes to the stable floor', to: 'glued', if: { item: 'glue' }, show: { notFlag: 'glued' } },
      { text: 'Back to the tents', to: 'tents' },
      { text: 'Go to the lists', to: 'lists' },
    ],
  },
  oats: {
    on: [{ flag: 'fed' }, { lose: 'rations' }],
    text: ['The horse lowers its head and eats your rations through the visor, delicately, without dropping a crumb. It nods its thanks.'],
    choices: [{ text: 'Back to the stall', to: 'stable' }],
  },
  dressed: {
    on: [{ flag: 'fed' }],
    text: ['Under the edge of its shoulder plate, the black horse has a wound that has never healed properly, rubbed raw by forty years of armour. You clean it and dress it. The horse stands very still while you do it, and afterwards it lowers its head and lets you scratch its ears.'],
    choices: [{ text: 'Back to the stall', to: 'stable' }],
  },
  armour_off: {
    on: [{ flag: 'armourOff' }],
    text: ['Strap by strap, plate by plate, the armour comes off. Underneath is a decrepit horse, grey round the muzzle, with a scar across its shoulder. It looks at its armour on the floor, and at you, and seems, for a moment, very tired.'],
    choices: [{ text: 'Back to the stall', to: 'stable' }],
  },
  stable_kick: {
    on: [{ damage: 'd6', from: 'The horse' }],
    text: ['A strap snaps. The horse kicks, once, apologetically, and you go across the stable into a hay bale.'],
    choices: [{ text: 'Get up', to: 'stable' }],
  },
  mirror: {
    on: [{ flag: 'mirrored' }],
    text: ['You hold up the mirror. The black horse looks at itself: the armour, the lance-rest, the empty saddle. It looks for a long time at the empty saddle. Then it looks away.'],
    choices: [{ text: 'Back to the stall', to: 'stable' }],
  },
  glued: {
    on: [{ flag: 'glued' }, { lose: 'glue' }],
    text: ['You glue all four of its shoes to the stable floor. The horse doesn’t seem to notice. When the trumpet blows for its next joust, it walks out of the stall, leaving four horseshoes and most of the floor behind.'],
    choices: [{ text: 'Back to the stall', to: 'stable' }],
  },
  lists: {
    text: (c) => [
      'Out on the lists, the black horse waits at the far end of the tilt for its next challenger. A squire holds a lance and a spare horse, a moth-eaten nag called Bramble, for anybody foolish enough to try.',
      c.flags.armourOff ? 'Without its armour, the black horse looks almost beatable.' : 'In its armour, it looks like a siege engine.',
    ],
    choices: [
      { text: 'Joust', to: 'joust' },
      { text: 'Strew caltrops along its side of the tilt', to: 'caltrops', if: { item: 'caltrops' } },
      { text: 'Blow the cavalry retreat on your whistle as it charges', to: 'retreat', if: { item: 'whistle' }, show: { notFlag: 'retreated' } },
      { text: 'Lasso it from the barrier and bring it down', test: { as: ['lasso'], stat: 'Str', dd: 10, skill: ['athletics'] },
        crit: { text: 'You lasso it first throw, and the crowd, who have never seen anything like it, give you a standing ovation, and some of their dinner.', effects: [{ heal: 'd4' }] },
        critFail: { text: 'You lasso it first throw. You forgot to let go of the other end.' },
        pass: 'roped', fail: 'trampled', if: { item: 'rope' } },
      { text: 'Cast Trip as it charges past', cast: 'trip', pass: 'roped_trip', fail: 'trampled' },
      { text: 'Cast Pacify on it, and lead it off the lists', cast: 'pacify', pass: 'pacified', fail: 'lists', critFail: 'galvanised_horse' },
      { text: 'Cast Galvanise on yourself, then joust', cast: 'galvanise', pass: 'joust_galv', fail: 'joust', critFail: 'pacified_self', show: { notFlag: 'galvanised' } },
      { text: 'Back to the stables', to: 'stable' },
      { text: 'Give up and leave', to: 'prize' },
    ],
  },
  joust: {
    text: (c) => [`You mount Bramble, take the lance and lower your visor, which doesn’t fit. The black horse bows. Then it charges${c.flags.armourOff ? ', without its armour, a little slower than you expected' : ''}.`],
    choices: [{ text: 'Charge', test: { stat: 'Str', dd: 12, skill: ['attack:melee'], profs: ['Sellsword', 'Pit fighter', 'Bodyguard'], why: 'you know how to hit something coming at you', mods: [{ if: { flag: 'armourOff' }, dd: 8 }, { if: { flag: 'retreated' }, dd: 8 }, { if: { flag: 'galvanised' }, dd: 8 }] },
      crit: { text: 'Your lance catches the shoulder plate dead centre, and the crowd go so wild that a duchess throws you her glove, with a ring still in it.', effects: [{ gold: 20 }] },
      critFail: { text: 'You charge with great courage. Bramble, who has no courage, charges the other way.' },
      pass: 'joust_won', fail: 'unhorsed' }],
  },
  unhorsed: {
    on: [{ damage: '2d6', from: 'The lance' }],
    text: ['The lance takes you square in the chest. You leave Bramble at the speed of a cannonball and arrive in the crowd. The black horse trots back to its end and bows.'],
    choices: [{ text: 'Get up', to: 'lists' }, { text: 'Fight it on foot', to: 'fight' }],
  },
  joust_won: {
    on: [{ flag: 'beaten' }],
    text: ['Your lance catches the black horse on the shoulder plate and it staggers, and stops. For the first time in three years, it has lost. It stands quite still at the end of the lists while the crowd goes wild, and then it bows to you, very low, and walks off the field.'],
    choices: [{ text: 'Collect your prize', to: 'prize' }],
  },
  retreat: {
    on: [{ flag: 'retreated' }],
    text: ['You blow the cavalry retreat as the black horse thunders down the tilt. It is an ancient horse, and it was trained back when cavalry still did as it was told. It wheels, and gallops back to its end, and stands there, confused, waiting for orders.'],
    choices: [{ text: 'Joust while it’s confused', to: 'joust' }],
  },
  caltrops: {
    on: [{ lose: 'caltrops' }, { flag: 'caltropsLaid' }],
    text: ['You scatter caltrops along the black horse’s side of the tilt. It charges, treads on them, and stops dead. It looks down at its feet. It looks at you. It is not angry. It is disappointed. Then it charges anyway, limping.'],
    choices: [{ text: 'Fight it', to: 'fight' }],
  },
  roped: {
    on: [{ flag: 'roped' }],
    text: ['Your rope goes over its head and you dig in your heels. The black horse goes down on its knees in a crash of plate. It doesn’t get up. It lies there, breathing hard, a creaky horse in heavy armour.'],
    choices: [{ text: 'Get it out of the tourney', to: 'prize' }],
  },
  trampled: {
    on: [{ damage: '2d6', from: 'A warhorse' }],
    text: ['The black horse comes down the lists like an avalanche and takes you with it, through the barrier and into the pie stall.'],
    choices: [{ text: 'Get up', to: 'lists' }],
  },
  fight: {
    text: ['The black horse squares up to you, bows, and charges.'],
    fight: { outdoors: true,
      monsters: [{ ...knightmare }], win: 'horse_down', flee: { to: 'lists', label: 'Dive over the barrier' },
      special: [{ label: 'Hold up your hand mirror', if: { item: 'mirror' }, flag: 'mirrorFight', text: 'It sees the empty saddle in the mirror and stops, mid-charge, head down.', stun: 1 }],
    },
  },
  horse_down: {
    on: [{ flag: 'horseDown' }],
    text: ['The black horse goes down on its knees and stays there. It doesn’t get up. After a while, two grooms come out and lead it away, very gently, limping.'],
    choices: [{ text: 'Collect your fee', to: 'prize' }],
  },
  prize: {
    end: 'victory',
    on: [
      { if: { any: [{ flag: 'retired' }, { flag: 'beaten' }, { flag: 'horseDown' }, { flag: 'roped' }] }, gold: 250, uncapped: true, msg: 'Lord Clatterby pays you 250GP.' },
      { if: { flag: 'dunstanWon' }, gold: 50, uncapped: true, msg: 'Sir Dunstan gives you the champion’s purse: 50GP. “I’ve got a cup,” he says. “What would I want with money?”' },
    ],
    text: (c) => [
      c.flags.retired ? (c.flags.dunstanWon ? 'Sir Dunstan Fairweather is champion of the Grand Tourney at Clatterby for the second time, forty years after the first. Thunderclap goes home with him to the almshouse, where they let him stand in the garden under the cup, which has been nailed to the wall. Sir Giles comes to visit sometimes, to ask how it was done.'
        : c.flags.dunstanFell ? 'Thunderclap goes home with Sir Dunstan to the almshouse, where they let him stand in the garden. Sir Dunstan tells everybody that he finished his last joust, which is true, and that he fell off on purpose, which isn’t, and nobody ever argues with him.'
          : 'Thunderclap goes home with Sir Dunstan to the almshouse, where they let him stand in the garden. Every morning Sir Dunstan is wheeled out to sit with him, and they watch the tourney flags together.')
        : c.flags.beaten ? 'The black horse never enters the tourney again. It stands in a field at Clatterby, in its armour, and bows to everybody who passes.'
          : c.flags.horseDown || c.flags.roped ? 'The black horse is taken to the knacker’s, and then, because Lord Clatterby can’t bring himself to do it, to a field. It never jousts again.'
            : 'You leave the tourney with nothing. Behind you, the black horse wins again.',
      `You leave Clatterby with ${c.flags.homeGold ? `${c.flags.homeGold} gold` : 'nothing but the clothes you stand up in'}.`,
    ],
  },
  healed: {
    on: [{ flag: 'fed' }],
    text: ['Under the edge of its shoulder plate, the black horse has a wound that has never healed properly, rubbed raw by forty years of armour. You lay a hand on it and pray, and the wound closes over, clean. The horse stands very still, and afterwards it lowers its head and leans it against your chest for a moment.'],
    choices: [{ text: 'Back to the stall', to: 'stable' }],
  },
  harmed: {
    on: [{ damage: 'd8', from: 'A warhorse' }],
    text: ['Your god scorns you. Instead of closing, the sore under the shoulder plate tears open. The black horse kicks you across the stall, once, and then stands with its head down, trembling, in a way that is worse than the kick.'],
    choices: [{ text: 'Get up', to: 'stable' }],
  },
  roped_trip: {
    on: [{ flag: 'roped' }],
    text: ['The black horse’s forelegs fold mid-charge. It goes down on its knees in a crash of plate and slides the last ten yards of the lists on its breastplate, sparking. It doesn’t get up. It lies there, breathing hard, a geriatric horse in far too much armour.'],
    choices: [{ text: 'Get it out of the tourney', to: 'prize' }],
  },
  pacified: {
    on: [{ flag: 'roped' }],
    text: ['The black horse stops halfway through its charge, lowers its head and stands there, at peace, for the first time in forty years. You take its bridle and lead it off the lists. It comes as quietly as a pony.'],
    choices: [{ text: 'Get it out of the tourney', to: 'prize' }],
  },
  galvanised_horse: {
    text: ['Your god scorns you. Instead of peace, the black horse is filled with unholy vigour. Steam comes out of its visor. It finishes its charge, turns at the end of the lists, and comes back for you. You are on foot.'],
    fight: { outdoors: true, monsters: [{ ...knightmare, name: 'The Knightmare (galvanised)', feats: [...(knightmare.feats || []), 'dealD6'], note: `${knightmare.note}; galvanised: +d6 damage` }], win: 'horse_down', flee: { to: 'stable', label: 'Vault the barrier and run' } },
  },
  joust_galv: {
    on: [{ flag: 'galvanised' }],
    text: ['Unholy vigour floods your arms. Your lance feels like a twig.'],
    choices: [{ text: 'Joust', to: 'joust' }],
  },
  pacified_self: {
    text: ['Your god scorns you. Instead of vigour, a great peace comes over you. You look at the lance, and the horse, and the crowd, and can’t think why anyone would want to knock anyone else off anything. It takes you half an hour to get over it.'],
    choices: [{ text: 'Back to the lists', to: 'lists' }],
  },
};

export const DEATH_TEXT = [
  'The black horse bows over your body, very politely, and goes back to its end of the lists.',
  'Your adventure ends here.',
];
