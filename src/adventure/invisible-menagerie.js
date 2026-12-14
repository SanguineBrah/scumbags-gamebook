// THE INVISIBLE MENAGERIE — steal an invisible egg from a travelling show of invisible animals. For a level 6–7 scumbag.
// Invisible monsters are hard to hit (d20) until something shows their outline: sand, flour, water, a ward, a sharp nose.

export const META = {
  tier: 7, id: 'invisible-menagerie', title: 'The Invisible Menagerie', levels: '6–7', final: 'collector',
  blurb: 'Professor Peculius’s Invisible Menagerie charges five gold to look at empty cages. Everyone assumes it’s a swindle. Lady Vellum, a collector of rare and impossible things, knows better, and will pay 400 gold for the egg of the invisible ostrich. Someone else is after the animals too. Someone from a very long way away.',
};

const porcupine = { name: 'Invisible porcupine', lvl: 3, range: 'engaged', feats: ['invisible'], note: 'Invisible (attacks against it use a d20 until you can see it); very, very spiky' };
const ape = { name: 'Invisible ape', lvl: 6, hp: 20, range: 'short', feats: ['invisible'], onHit: { stat: 'Con', dd: 8, label: 'keep your lunch down', text: 'Invisible faeces. You fall to your knees, retching.', effect: 'prone' }, note: 'Invisible; detected by smell; throws invisible faeces (on hit, d8 Con save or retch on the floor)' };
const visitor = { name: 'The Visitor', lvl: 6, range: 'medium', onHit: { stat: 'Dex', dd: 8, label: 'dodge the ray', text: 'The ray clips you.', effect: 'disintegrate' }, note: 'Ray gun: on hit, d8 Dex save or something non-magical and non-organic you’re wearing turns to dust' };

export const SECTIONS = {
  start: {
    text: [
      'Professor Peculius’s Invisible Menagerie has pitched its tent on the common outside Upper Gloaming. Posters show a lot of empty space, beautifully drawn. SEE THE INVISIBLE APE! SEE THE INVISIBLE OSTRICH! SEE NOTHING AT ALL, FOR FIVE GOLD!',
      'Lady Vellum meets you at the gate in a veil and a great many furs. “The ostrich is real,” she says. “It has laid an egg. Invisible, naturally. Four hundred gold, and I shan’t ask how.” As she leaves, something whooshes overhead with no noise at all and lands in the field behind the tent with a soft green glow.',
    ],
    choices: [
      { text: 'Pay 5GP and go in like everyone else', to: 'big_top', if: { gold: 5 }, effects: [{ gold: -5 }] },
      { text: 'Slip under the canvas', test: { stat: 'Dex', dd: 8, skill: ['skulduggery'] },
        crit: { text: 'You slip under the canvas so neatly that you come up in the front row, in a reserved seat, next to the mayor, who offers you a sweet.', effects: [{ heal: 'd4' }] },
        critFail: { text: 'You slip under the canvas, and come up inside a cage. It isn’t empty. Something invisible licks your ear and sneezes.' },
        pass: 'big_top', fail: 'strongman' },
      { text: 'Go and see what landed in the field', to: 'saucer' },
    ],
  },
  gate: {
    text: (c) => [
      c.flags.brunoDown ? 'You’re back at the menagerie gate. Bruno is still sitting in the sawdust by the entrance, and waves you through without getting up.' : c.flags.brunoAngry ? 'You’re back at the menagerie gate. Bruno stands in front of it with his arms folded, watching you, and every so often he cracks his knuckles.' : 'You’re back at the menagerie gate. The posters flap in the wind. Inside, a crowd laughs at nothing.',
      c.flags.visitorGone ? 'The field behind the tent is empty, apart from a scorched circle in the grass.' : 'In the field behind the tent, something silver hums.',
    ],
    choices: [
      { text: 'Walk in past Bruno', to: 'big_top', show: { flag: 'brunoDown' } },
      { text: 'Pay 5GP and go in like everyone else', to: 'big_top', if: { gold: 5 }, effects: [{ gold: -5 }], show: { notFlag: 'brunoDown' } },
      { text: 'Slip under the canvas', test: { stat: 'Dex', dd: 8, skill: ['skulduggery'] },
        crit: { text: 'You slip under the canvas so neatly that you come up in the front row, in a reserved seat, next to the mayor, who offers you a sweet.', effects: [{ heal: 'd4' }] },
        critFail: { text: 'You slip under the canvas, and come up inside a cage. It isn’t empty. Something invisible licks your ear and sneezes.' },
        pass: 'big_top', fail: 'strongman', show: { none: [{ flag: 'brunoAngry' }, { flag: 'brunoDown' }] } },
      { text: 'Fight Bruno for the gate', to: 'bruno_fight', show: { flag: 'brunoAngry' } },
      { text: 'Go back to the field', to: 'saucer', show: { notFlag: 'visitorGone' } },
    ],
  },
  strongman: {
    text: ['A hand like a ham lifts you out from under the canvas by your collar. It belongs to Bruno, the menagerie’s strongman, who is also its ticket inspector, cook and vet. “Five gold,” he says, “or I fold you.”'],
    choices: [
      { text: 'Pay up (5GP)', to: 'big_top', if: { gold: 5 }, effects: [{ gold: -5 }] },
      { text: 'Challenge him to arm-wrestle for free entry', test: { stat: 'Str', dd: 8, skill: ['athletics'], profs: ['Pit fighter', 'Sellsword'], why: 'you’ve done this in taverns' },
        crit: { text: 'Bruno’s arm goes down, and the table goes with it. He gives you back the takings from the last idiot who tried.', effects: [{ gold: 25 }] },
        critFail: { text: 'You grip Bruno’s hand and push with everything you have. Bruno, who hasn’t started yet, asks whether you’re ready.' },
        pass: 'bruno_beaten', fail: 'bruno_fight' },
      { text: 'Cast Command on him: “Let me in”', cast: 'command', pass: 'bruno_commanded', fail: 'bruno_fight' },
      { text: 'Fight him', to: 'bruno_fight' },
    ],
  },
  bruno_beaten: {
    on: [{ flag: 'bruno' }],
    text: ['Bruno’s arm goes down with a crash that shakes the tent. He looks at it, then at you, with deep respect. “Free entry,” he says. “And a tip. The ape hates the smell of onions. Never stand downwind of the ape.”'],
    choices: [{ text: 'Go into the big top', to: 'big_top' }],
  },
  bruno_fight: {
    on: [{ flag: 'brunoAngry' }],
    text: ['Bruno rolls up his sleeves. He has a tattoo of his own name on each arm, in case he forgets.'],
    fight: { outdoors: true, monsters: [{ name: 'Bruno', proper: true, lvl: 4, range: 'engaged', onHit: { stat: 'Str', dd: 6, label: 'stay upright', text: 'He folds you.', effect: 'prone' }, note: 'Strongman, ticket inspector, cook and vet; on hit, d6 Str save or be folded (prone)' }], win: 'bruno_down', flee: { to: 'gate', label: 'Back off' } },
  },
  bruno_down: {
    on: [{ unflag: 'brunoAngry' }, { flag: 'brunoDown' }],
    text: ['Bruno sits down in the sawdust and decides you can go in for free.'],
    choices: [{ text: 'Go into the big top', to: 'big_top' }],
  },
  saucer: {
    text: (c) => c.flags.visitorAngry ? [
      'The Visitor is waiting by its craft with its hairdryer raised. “YOU AGAIN,” it says. “HOSTILE SPECIMEN. I HAVE RECALIBRATED.”',
    ] : c.flags.visitorDeal ? [
      'The Visitor is still by its craft, studying the tent through its tube. It waves at you with three fingers. “BRING THE APE,” it says. “I HAVE PREPARED A SMALL CAGE AND A VERY LARGE BANANA.”',
    ] : c.flags.visitorFriend ? [
      'The Visitor is still by its craft, studying the tent through its tube. It nods at you, politely, as one rare thing to another.',
    ] : [
      'In the field behind the tent sits a silver disc the size of a haystack, humming. Beside it stands a small grey person in a silver suit, holding a pistol shaped like a hairdryer. It is studying the menagerie tent through a tube. It turns its enormous black eyes on you.',
      '“GREETINGS,” it says, in a voice like a wet finger on glass. “I AM COLLECTING SPECIMENS. YOUR PLANET’S INVISIBLE APE IS VERY RARE. ARE YOU RARE?”',
    ],
    choices: [
      { text: 'Show it the glowing slate', to: 'visitor_trade', if: { item: 'ipad' }, show: { notFlag: 'visitorAngry' } },
      { text: 'Hand it the time-traveller’s business card', to: 'visitor_card', if: { item: 'card' }, show: { notFlag: 'visitorAngry' } },
      { text: 'Say you’re very common, and offer to help it catch the ape', test: { stat: 'Cha', dd: 8, skill: ['social', 'languages', 'lying'], profs: ['Envoy'], why: 'diplomacy is your trade' },
        crit: { text: '“YOU ARE THE MOST COMMON SPECIMEN I HAVE MET,” says the Visitor, delighted. It gives you a lump of yellow metal on account. It is the size of a plum.', effects: [{ gold: 30 }] },
        critFail: { text: 'You say you’re very common, and then, to prove it, you pick your nose. The Visitor takes notes, and then a step back.' },
        pass: 'visitor_deal', fail: 'visitor_fight', show: { none: [{ flag: 'visitorAngry' }, { flag: 'visitorDeal' }, { flag: 'visitorFriend' }] } },
      { text: 'Offer to help it catch the ape', to: 'visitor_deal', show: { flag: 'visitorFriend', notFlag: 'visitorDeal' } },
      { text: 'Attack it', to: 'visitor_fight' },
      { text: 'Back away to the tent', to: 'gate' },
    ],
  },
  visitor_trade: {
    on: [{ lose: 'ipad' }, { gold: 150, msg: 'It pays you in small heavy coins with no faces. A fence will take them as 150GP.' }, { flag: 'visitorFriend' }], onceOnly: true,
    text: ['The Visitor takes the slate in both hands and makes a sound like a kettle. “PRIMITIVE,” it says reverently. “WONDERFULLY PRIMITIVE. IT IS AT ONE PER CENT.” It pays you handsomely and promises not to disintegrate you.'],
    choices: [{ text: 'Offer to help it catch the ape', to: 'visitor_deal' }, { text: 'Go back to the tent', to: 'gate' }],
  },
  visitor_card: {
    on: [{ lose: 'card' }, { flag: 'visitorFriend' }],
    text: ['The Visitor reads the card. “DISRUPTOR,” it says. “THOUGHT LEADER.” It looks at you with something like fear. “YOU ARE FROM THE SAME SPECIES AS THAT ONE. HE TRIED TO SELL ME A TIMESHARE.” It decides you are too dangerous to disintegrate.'],
    choices: [{ text: 'Offer to help it catch the ape', to: 'visitor_deal' }, { text: 'Go back to the tent', to: 'gate' }],
  },
  visitor_deal: {
    on: [{ flag: 'visitorDeal' }],
    text: ['“ACCEPTABLE,” says the Visitor. “BRING THE APE TO MY CRAFT. I SHALL PAY YOU IN ANY QUANTITY OF YOUR YELLOW METAL. I HAVE A GREAT DEAL OF IT. IT IS USELESS.”'],
    choices: [{ text: 'Go back to the tent', to: 'gate' }],
  },
  visitor_fight: {
    on: [{ flag: 'visitorAngry' }, { unflag: 'visitorDeal' }],
    text: ['The Visitor raises its hairdryer. “HOSTILE,” it says sadly. “AS PREDICTED.”'],
    fight: { outdoors: true, monsters: [visitor], distance: 2, win: 'visitor_down', flee: { to: 'gate', label: 'Dive behind the tent' } },
  },
  visitor_down: {
    on: [{ flag: 'visitorGone' }, { gold: 100, msg: 'Inside the craft: a sack of useless yellow metal. 100GP.' }], onceOnly: true,
    text: ['The Visitor retreats into its craft, which takes off silently and vanishes into the clouds. It leaves behind a sack of gold and a very bad review of your planet.'],
    choices: [{ text: 'Go back to the tent', to: 'gate' }],
  },
  big_top: {
    text: (c) => [
      c.flags.profDown
        ? 'Inside the big top, a crowd of villagers stares at a ring of empty cages. With nobody to describe what they can’t see, they are starting to suspect they have been had.'
        : `Inside the big top, a crowd of villagers stares at a ring of empty cages while Professor Peculius, in a top hat and a cape covered in eyes, describes what they can’t see. ${c.flags.apeSold || c.flags.apeDown ? '“And here,” he cries, “the INVISIBLE APE!” Nothing happens. He taps the cage. Nothing happens again. The crowd applauds the best bit yet.' : '“And here,” he cries, “the INVISIBLE APE!” A cage door rattles. The crowd laughs. Something in the cage grunts, and the smell reaches the back row.'}`,
      'There’s a food stall selling flour cakes, the professor’s caravan behind a curtain, an aviary roped off at the back, and a pen of straw marked DO NOT TOUCH.',
      c.flags.flour ? 'You have a sack of flour under your arm.' : '',
    ].filter(Boolean),
    choices: [
      { text: 'Buy a sack of flour from the food stall (2GP)', to: 'flour', if: { gold: 2 }, show: { notFlag: 'flour' } },
      { text: 'Go to the aviary', to: 'aviary', show: { notFlag: 'egg' } },
      { text: 'Step into the pen marked DO NOT TOUCH', to: 'porcupine', show: { notFlag: 'keys' } },
      { text: 'Get a closer look at the ape', to: 'ape_cage', show: { none: [{ flag: 'apeSold' }, { flag: 'apeDown' }] } },
      { text: 'Walk into the professor’s caravan', to: 'caravan', show: { flag: 'profDown' } },
      { text: 'Slip behind the curtain to the professor’s caravan', show: { notFlag: 'profDown' }, test: { stat: 'Dex', dd: 6, skill: ['skulduggery'] },
        crit: { text: 'You slip behind the curtain while the professor is describing an invisible giraffe, and pick his pocket on the way past, for practice.', effects: [{ gold: 20 }] },
        critFail: { text: 'You slip behind the curtain, which turns out to be the professor’s cape.' },
        pass: 'caravan', fail: 'professor' },
      { text: 'Leave', to: 'collector' },
    ],
  },
  flour: {
    on: [{ flag: 'flour' }, { gold: -2 }],
    text: ['The woman at the stall sells you a sack of flour and a knowing look. “For the porcupine?” she says. “Throw it before you step, love, not after.”'],
    choices: [{ text: 'Back to the ring', to: 'big_top' }],
  },
  porcupine: {
    text: (c) => c.flags.porcupineSeen ? ['The porcupine is still sitting on the keys, glaring at you.'] : ['The pen looks empty: straw, a water trough, a sign. The straw near the trough is flattened in a shape about the size of a pig. The shape breathes.'],
    choices: [
      { text: 'Deal with the porcupine', to: 'porcupine_seen', show: { flag: 'porcupineSeen' } },
      { text: 'Throw flour over it first', to: 'porcupine_seen', if: { flag: 'flour', flagText: 'flour' }, show: { notFlag: 'porcupineSeen' } },
      { text: 'Cast True sight, and look at the pen as it really is', cast: 'truesight', pass: 'porcupine_seen', fail: 'porcupine', show: { notFlag: 'porcupineSeen' } },
      { text: 'Cast Dispel magic on the straw, and end its invisibility', cast: 'dispel', pass: 'porcupine_seen', fail: 'porcupine', show: { notFlag: 'porcupineSeen' } },
      { text: 'Throw pocket sand over it', to: 'porcupine_seen', if: { item: 'pocketsand' }, effects: [{ lose: 'pocketsand' }], show: { notFlag: 'porcupineSeen' } },
      { text: 'Throw your tent over the flattened straw', to: 'porcupine_seen', if: { item: 'tent' }, effects: [{ flag: 'porcTent' }, { lose: 'tent' }], show: { notFlag: 'porcupineSeen' } },
      { text: 'Splash it with a bucket of trough water', to: 'porcupine_seen', if: { item: 'bucket' }, show: { notFlag: 'porcupineSeen' } },
      { text: 'Walk across carefully', test: { stat: 'Dex', dd: 8, save: true },
        crit: { text: 'You step over every quill the porcupine has ever shed, without seeing a single one.' },
        critFail: { text: 'You walk across carefully, on tiptoe, which turns out to be the best way to step on a porcupine.' },
        pass: 'porcupine_past', fail: 'porcupine_fight', show: { notFlag: 'porcupineSeen' } },
      { text: 'Back to the ring', to: 'big_top' },
    ],
  },
  porcupine_seen: {
    on: [{ flag: 'porcupineSeen' }],
    text: (c) => [`${c.flags.porcTent ? 'Your tent settles over a lump the size of a pig, with quills coming through it everywhere. It will never keep the rain out again, so you leave it where it is. Inside the lump is an extremely annoyed porcupine. Now you can see where it is, you can walk round it.' : 'An extremely annoyed porcupine appears in the straw, every quill outlined. It is the size of a pig. Now you can see it, you can walk round it.'} Underneath it, where it was sitting, is a ring of keys.`],
    choices: [
      { text: 'Hook the keys out from under it with your pole', to: 'keys', if: { item: 'pole' } },
      { text: 'Lure it off the keys with your rations', to: 'keys', if: { item: 'rations' }, effects: [{ lose: 'rations' }] },
      { text: 'Shoo it off the keys', test: { stat: 'Wis', dd: 8, skill: ['survival'], profs: ['Hunter', 'Woodcutter'], why: 'you know animals' },
        crit: { text: 'You shoo it off the keys, and it waddles away, and then comes back and puts its nose in your hand. It likes you. Nobody has ever been able to see it before.' },
        critFail: { text: 'You shoo the porcupine. It shoos you back, which is worse, because it uses its quills.' },
        pass: 'keys', fail: 'porcupine_fight' },
      { text: 'Back to the ring', to: 'big_top' },
    ],
  },
  porcupine_past: {
    text: ['You cross the pen without touching anything you can’t see. Under a pile of straw by the far fence, something jingles: a ring of keys, dropped by someone less careful.'],
    choices: [{ text: 'Take the keys', to: 'keys' }],
  },
  porcupine_fight: {
    text: ['Your foot finds the porcupine. The porcupine finds your foot.'],
    fight: { monsters: [porcupine], win: 'keys', flee: { to: 'big_top', label: 'Hop back into the ring' }, special: [{ label: 'Throw flour over it', if: { flag: 'flour' }, flag: 'porcFloured', text: 'A cloud of flour, and there it is, every quill outlined.', reveal: true }] },
  },
  keys: {
    on: [{ flag: 'keys' }],
    text: ['The keys are labelled APE, OSTRICH, CARAVAN and DO NOT LOSE.'],
    choices: [{ text: 'Back to the ring', to: 'big_top' }],
  },
  aviary: {
    text: ['Behind a rope at the back of the tent, a tall cage stands empty. On a platform twelve feet up sits a large, invisible bird. You know it’s there because the platform creaks and every so often an invisible beak snaps at a passing fly. Below it, the straw is churned by enormous invisible feet.'],
    choices: [
      { text: 'Unlock the cage with the keys', to: 'aviary_in', if: { flag: 'keys', flagText: 'the keys' } },
      { text: 'Pick the lock', test: { stat: 'Dex', dd: 8, skill: ['skulduggery'] },
        crit: { text: 'The lock falls open, and so does a little box bolted to the door, where the keeper keeps the ostrich’s prize rosettes, and a couple of silver medals.', effects: [{ gold: 20 }] },
        critFail: { text: 'Your pick goes into the lock, and something on the other side of the bars pecks it out of your hand.' },
        pass: 'aviary_in', fail: 'aviary_noise', if: { item: 'tools' } },
      { text: 'Burn through the lock with acid', to: 'aviary_in', if: { item: 'acid' }, effects: [{ lose: 'acid' }] },
      { text: 'Cast Knock on the lock', cast: 'knock', pass: 'aviary_in', fail: 'aviary_noise' },
      { text: 'Back to the ring', to: 'big_top' },
    ],
  },
  aviary_noise: {
    text: ['The lock stays shut, and something gives a loud metallic ping. On its platform, the invisible ostrich stands up, which you can tell because the platform sighs with relief.'],
    choices: [{ text: 'Back to the ring before anyone comes', to: 'big_top' }],
  },
  aviary_in: {
    text: ['Inside the cage, the ostrich is up on its platform, and it is not happy to see you. The egg must be up there with it. Somewhere. Invisible.'],
    choices: [
      { text: 'Feel around the platform for the egg', test: { stat: 'Dex', dd: 12, skill: ['skulduggery'], mods: [{ if: { anyItem: ['pocketsand', 'tent'] }, dd: 8 }, { if: { flag: 'flour' }, dd: 8 }] },
        crit: { text: 'Your hand closes on the egg first time. It is warm, and heavy, and you can feel something inside it turning over in its sleep.' },
        critFail: { text: 'You feel around the platform, and find something warm, round and heavy. It isn’t the egg. The ostrich lets you know what it is.' },
        pass: 'egg', fail: 'ostrich_fight' },
      { text: 'Cast Throw voice to call it down, like a lady ostrich', cast: 'voice', pass: 'ostrich_lured', fail: 'ostrich_fight' },
      { text: 'Cast Ward on the platform, so it rings when the ostrich moves', cast: 'ward', pass: 'ostrich_lured', fail: 'ostrich_fight' },
      { text: 'Cast True sight, and see where the egg really is', cast: 'truesight', pass: 'egg_seen', fail: 'aviary_in' },
      { text: 'Cast Ascend, and float up to the platform', cast: 'ascend', pass: 'ascended', fail: 'aviary_in', critFail: 'descended' },
      { text: 'Tempt it down with your rations', to: 'ostrich_lured', if: { item: 'rations' }, effects: [{ lose: 'rations' }] },
      { text: 'Sweep the platform with your pole until something egg-shaped rolls off into your arms', test: { stat: 'Dex', dd: 6, save: true },
        crit: { text: 'The egg rolls off into your arms, and so, on the second sweep, does the ostrich’s purse, which is a thing ostriches apparently have.', effects: [{ gold: 20 }] },
        critFail: { text: 'You sweep the platform, and something round rolls off into your arms. It is the ostrich’s head. The rest of the ostrich follows it.' },
        pass: 'egg', fail: 'ostrich_fight', if: { item: 'pole' } },
      { text: 'Climb up and take the egg by force', to: 'ostrich_fight' },
    ],
  },
  ostrich_lured: {
    text: ['The ostrich comes down off its platform with a thump and stalks off to the far end of the cage, where it pecks at nothing. You climb up and pat the platform until your hand finds something smooth, warm and the size of your head.'],
    choices: [{ text: 'Take the egg', to: 'egg' }],
  },
  ostrich_fight: {
    text: ['Something invisible and seven feet tall comes down off the platform at you, kicking.'],
    fight: { ceiling: 'high',
      monsters: [{ name: 'Invisible ostrich', lvl: 4, range: 'engaged', feats: ['invisible'], note: 'Invisible; kicks like a horse; very protective of its egg' }],
      win: 'egg', flee: { to: 'big_top', label: 'Run for it' },
      special: [
        { label: 'Throw flour at the noise', if: { flag: 'flour' }, flag: 'ostFloured', text: 'A white ostrich appears, coughing.', reveal: true },
        { label: 'Splash it with a bucket of water', if: { item: 'bucket' }, flag: 'ostWet', text: 'Water runs off an ostrich-shaped nothing, and for a moment, you can see its outline.', reveal: true },
        { label: 'Throw your tent over it', if: { item: 'tent' }, flag: 'ostTent', text: 'Your tent comes down over something tall and furious, and for once the ostrich has a shape: a canvas one, with legs.', reveal: true },
      ],
    },
  },
  egg: {
    on: [{ flag: 'egg' }, { msg: 'The egg weighs as much as a small dog and is perfectly invisible. You keep a hand on it at all times.' }],
    text: ['You tuck the egg into your coat. Your coat now has a large, egg-shaped bulge that nobody can see the cause of.'],
    choices: [{ text: 'Back to the ring', to: 'big_top' }],
  },
  ape_cage: {
    text: (c) => [
      'The ape’s cage is the size of a cottage and seems to be empty, apart from the smell. The bars are bent outwards in two places. Invisible bananas lie peeled on the floor.',
      c.flags.bruno ? 'You make sure you’re standing upwind.' : '',
    ].filter(Boolean),
    choices: [
      { text: 'Open the cage with the keys and lead it out to the Visitor', test: { stat: 'Wis', dd: 8, skill: ['survival'], profs: ['Hunter', 'Woodcutter'], why: 'you know animals', mods: [{ if: { any: [{ flag: 'bruno' }, { item: 'rations' }, { item: 'rope' }, { item: 'chain' }] }, dd: 4 }] },
        crit: { text: 'The ape takes your hand like a child, and walks out with you, and hums. You didn’t know apes hummed. You didn’t know you could see a hum.' },
        critFail: { text: 'You open the cage, hold up a banana and call it, in your gentlest voice. You are holding the banana upside down, which, to an ape, is a deadly insult.' },
        pass: 'ape_led', fail: 'ape_fight', if: { flag: 'keys', flagText: 'the keys' }, show: { flag: 'visitorDeal' } },
      { text: 'Rattle the bars', to: 'ape_fight' },
      { text: 'Cast Pacify on it, then lead it out to the Visitor', cast: 'pacify', pass: 'ape_calm', fail: 'ape_fight', critFail: 'ape_galvanised', if: { flag: 'keys', flagText: 'the keys' }, show: { flag: 'visitorDeal' } },
      { text: 'Cast Humble on it, and carry it out to the Visitor under your arm', cast: 'humble', pass: 'ape_shrunk', fail: 'ape_fight', critFail: 'ape_emboldened', if: { flag: 'keys', flagText: 'the keys' }, show: { flag: 'visitorDeal' } },
      { text: 'Back away', to: 'big_top' },
    ],
  },
  ape_led: {
    on: [{ flag: 'apeSold' }, { gold: 250, msg: 'The Visitor pays in useless yellow metal: 250GP.' }], onceOnly: true,
    text: (c) => [`${c.flags.apeSmall ? 'You carry an invisible ape the size of a cat out of the back of the tent, under your arm, where it chatters crossly.' : c.flags.apeCalm ? 'You walk an invisible ape out of the back of the tent, as peaceful as a cow, holding its invisible hand.' : 'You walk an invisible ape out of the back of the tent, holding an invisible banana in front of it, which is harder than it sounds.'} The Visitor greets it with a squeal of joy, and the craft takes off with the ape inside, both of them waving.`],
    choices: [{ text: 'Back to the ring', to: 'big_top' }],
  },
  ape_fight: {
    text: ['Something huge and invisible hits the bars from the inside, and the cage door bursts open. You smell it before anything else.'],
    fight: { ceiling: 'high',
      monsters: [ape], distance: 1, win: 'ape_down', flee: { to: 'big_top', label: 'Run into the crowd' },
      special: [
        { label: 'Throw flour at the smell', if: { flag: 'flour' }, flag: 'apeFloured', text: 'A white, ape-shaped cloud appears, roaring. Now you can see what you’re hitting.', reveal: true },
        { label: 'Throw your tent over it', if: { item: 'tent' }, flag: 'apeTent', text: 'Your tent comes down over the smell, and the ape has a shape at last: a huge, lumpy, canvas-coloured one, roaring.', reveal: true },
        { label: 'Follow it by smell', if: { any: [{ skill: 'survival' }, { feature: 'hunter' }] }, flag: 'apeSniffed', text: 'You close your eyes and track it by its stink. There.', reveal: true },
      ],
    },
  },
  ape_down: {
    on: [{ flag: 'apeDown' }],
    text: ['The invisible ape lies down in the sawdust and sulks, invisibly. The crowd, who saw a scumbag fighting nothing for five minutes, give you a round of applause.'],
    choices: [{ text: 'Back to the ring', to: 'big_top' }],
  },
  caravan: {
    text: (c) => [
      'The professor’s caravan is a cramped wooden box full of velvet, posters and a small iron safe. On the desk lies an open ledger of takings: SEE NOTHING, five gold, a thousand times over.',
      c.flags.caravanLocked ? 'The door is padlocked, from the inside.' : c.flags.padlockUsed && !c.flags.safe && !c.flags.profDown && !c.flags.profCame ? 'Somewhere outside, somebody is looking for a spare key.' : '',
    ].filter(Boolean),
    choices: [
      { text: 'Padlock the door behind you, so nobody walks in on you', to: 'caravan', if: { item: 'padlock' }, effects: [{ flag: 'caravanLocked' }, { flag: 'padlockUsed' }], show: { none: [{ flag: 'padlockUsed' }, { flag: 'safe' }, { flag: 'profDown' }] } },
      { text: 'Open the safe with the keys', to: 'safe', if: { flag: 'keys', flagText: 'the keys' }, show: { notFlag: 'safe' } },
      { text: 'Pick the safe', test: { stat: 'Dex', dd: 12, skill: ['skulduggery'] },
        crit: { text: 'The safe opens, and inside the safe is a smaller safe, with the good money in it, which opens too.', effects: [{ gold: 30 }] },
        critFail: { text: 'You crack the safe, and inside it is a smaller safe, and inside that a smaller one, and you are on the fifth safe when you hear the caravan door.' },
        pass: 'safe', fail: 'professor', if: { item: 'tools' }, show: { notFlag: 'safe' } },
      { text: 'Cast Knock on the safe', cast: 'knock', pass: 'safe', fail: 'professor', show: { notFlag: 'safe' } },
      { text: 'Back to the ring', to: 'big_top', effects: [{ unflag: 'caravanLocked' }] },
    ],
  },
  safe: {
    on: [{ flag: 'safe' }, { gold: 180 }, { unflag: 'caravanLocked' }],
    text: ['The safe holds a season’s takings from people paying to see nothing. You leave him the nothing.'],
    choices: [{ text: 'Back to the ring', to: 'big_top' }],
  },
  professor: {
    redirect: [{ if: { flag: 'profDown' }, to: 'safe_jam' }, { if: { flag: 'caravanLocked' }, to: 'caravan_rattled' }],
    on: [{ flag: 'profCame' }],
    text: ['Professor Peculius catches you in the act. He doesn’t shout. He sweeps back his cape, and his hands start to glow. “My animals,” he says, “are invisible. I am merely very hard to see coming.”'],
    fight: {
      monsters: [{ name: 'Professor Peculius', lvl: 5, range: 'medium', dmg: '10', note: 'Showman and wizard; casts arcane bolt (10 damage)' }],
      distance: 1, win: 'professor_down', flee: { to: 'big_top', label: 'Lose yourself in the crowd' },
    },
  },
  caravan_rattled: {
    on: [{ unflag: 'caravanLocked' }],
    text: ['The safe stays shut. Behind you, the caravan door rattles. Somebody outside tries it, says a word they don’t use in the ring, and goes off to find the spare key. You haven’t got long.'],
    choices: [{ text: 'Back to the safe', to: 'caravan' }],
  },
  safe_jam: {
    text: ['The safe stays shut. It was built by someone who expected people like you. The professor’s empty cape watches you from the floor.'],
    choices: [{ text: 'Back to the ring', to: 'big_top' }],
  },
  professor_down: {
    on: [{ flag: 'profDown' }],
    text: ['The professor collapses into his cape. When you look again, the cape is empty. He was never very easy to see.'],
    choices: [{ text: 'Search the caravan', to: 'caravan' }],
  },
  collector: {
    end: 'victory',
    on: [{ if: { flag: 'egg' }, gold: 400, uncapped: true, msg: 'Lady Vellum pays 400GP for the invisible egg.' }],
    text: (c) => [
      c.flags.egg
        ? 'Lady Vellum takes the invisible egg with trembling hands and puts it in a glass case, where it sits in pride of place, looking exactly like an empty glass case.'
        : 'Lady Vellum is not pleased to see you empty-handed. “Next time,” she says, “bring me nothing I can’t see.”',
      c.flags.apeSold ? 'Far overhead, a silent green light crosses the stars. Somewhere up there, an invisible ape is having the time of its life.' : '',
      `You leave Upper Gloaming with ${c.flags.homeGold ? `${c.flags.homeGold} gold` : 'nothing but the clothes you stand up in'}.`,
    ].filter(Boolean),
  },
  bruno_commanded: {
    text: ['“Let me in,” you say. Bruno lifts the canvas for you like a curtain, bows, and holds it there until you’re through. Then he stands looking at his hand for a long time, wondering why he did that.'],
    choices: [{ text: 'Go into the big top', to: 'big_top' }],
  },
  egg_seen: {
    text: ['You see the aviary as it really is: a seven-foot ostrich glaring down from the platform, and under its feet, not in the nest at all, an egg the size of a man’s head, wedged in a crack in the planks where it rolled. You can reach it from the floor with one arm.'],
    choices: [{ text: 'Take it, very carefully', test: { stat: 'Dex', dd: 6, skill: ['skulduggery'] },
      crit: { text: 'You take the egg so carefully that the ostrich doesn’t notice, and you leave your hat in its place. It starts to sit on that instead.' },
      critFail: { text: 'You reach for the egg, and the ostrich, which can now see that you can see it, takes it personally.' },
      pass: 'egg', fail: 'ostrich_fight' }],
  },
  descended: {
    on: [{ damage: '6d6', from: 'The fall' }],
    text: ['Your god scorns you. Instead of floating up gently, you are launched straight up through the top of the aviary, the top of the big top and a passing flock of starlings, and then you come down again, through all of them in reverse order, into the sawdust. The ostrich looks down at you with interest.'],
    choices: [{ text: 'Get up, if you can', to: 'aviary_in' }],
  },
  ape_galvanised: {
    text: ['Your god scorns you. Instead of calm, the ape is filled with unholy vigour. The bars bend outwards in a third place.'],
    choices: [{ text: 'Brace yourself', to: 'ape_fight' }],
  },
  ape_emboldened: {
    text: ['Your god scorns you. Instead of shrinking, the ape grows to twice its size. The top of the cage comes off like the lid of a tin. It is still invisible, which somehow makes it worse.'],
    choices: [{ text: 'Brace yourself', to: 'ape_fight' }],
  },
  ape_calm: {
    on: [{ flag: 'apeCalm' }],
    text: ['A great peace settles on the cage. Something huge and invisible sighs, and sits down in the straw, and lets you open the door.'],
    choices: [{ text: 'Lead it out to the Visitor', to: 'ape_led' }],
  },
  ape_shrunk: {
    on: [{ flag: 'apeSmall' }],
    text: ['Something in the cage gives a surprised squeak, which is not a noise an ape that size could make. It isn’t that size any more. You open the door and feel around in the straw until you find it: warm, furious and about as big as a cat.'],
    choices: [{ text: 'Carry it out to the Visitor', to: 'ape_led' }],
  },
  ascended: {
    text: ['You float gently up off the sawdust to the top of the platform. The ostrich, which has never seen anything fly that wasn’t a bird, backs into the corner and stares at you. Under where it was sitting is the egg.'],
    choices: [{ text: 'Take the egg', to: 'egg' }],
  },
};

export const DEATH_TEXT = [
  'They put you in an empty cage with a sign that says SCUMBAG. Everybody pays five gold to see it.',
  'Your adventure ends here.',
];
