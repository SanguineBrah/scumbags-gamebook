// TAKING THE WATERS — get a giant blob out of a fashionable spa before the season starts. For a level 6–7 scumbag.

export const META = {
  tier: 7, id: 'taking-the-waters', title: 'Taking the Waters', levels: '6–7', final: 'season',
  blurb: 'The Royal Spa at Sludgeby has the finest hot spring in the land, and since last winter, something living in it. Guests come out lighter: lighter of rings, necklaces and, in one case, a husband. Mr Bubbleby, the manager, will pay 300 gold to have it gone, quietly, before the season opens on Saturday. Whatever it has swallowed is presumably still in there.',
};

const blob = { name: 'The blob', lvl: 7, hp: 22, range: 'engaged', onHit: { stat: 'Str', dd: 8, label: 'pull yourself free', text: 'It closes over you, and starts to digest.', effect: 'damage', amount: '2d4' }, note: 'A giant blob, warm and clear as soup (22 HP); on hit, d8 Str save or take 2d4 more' };
const leeches = { name: 'Therapeutic leeches', plural: true, lvl: 4, hp: 12, range: 'engaged', feats: ['tiny'], note: 'A tank of medical leeches, very keen (+2 to tests when being attacked)' };

const duchessIn = (c) => c.flags.duchessIn && !c.flags.duchessOut;
const asleep = (c) => !c.flags.whitlow && duchessIn(c) ? ' Lord Whitlow and the Duchess of Fenwick are still in the middle of it, fast asleep.'
  : !c.flags.whitlow ? ' Lord Whitlow is still in the middle of it, fast asleep.'
    : duchessIn(c) ? ' The Duchess of Fenwick is still in the middle of it, fast asleep.' : '';
const STILL = { none: [{ flag: 'drained' }, { flag: 'dropped' }, { flag: 'salted' }, { flag: 'polluted' }, { flag: 'blobGone' }] };

export const SECTIONS = {
  start: {
    text: [
      'Mr Bubbleby, manager of the Royal Spa, is a damp, anxious man in a striped bathing costume, which he wears to work. “It’s in the Great Bath,” he says. “It looks just like the water. You only notice it when it notices you. We’ve lost three wedding rings, a tiara, Lord Whitlow’s teeth and Lord Whitlow.”',
      '“The season opens on Saturday. The Duchess of Fenwick is coming. If she gets eaten, nobody will ever come again.” He wrings his hands. “Three hundred gold. Quietly. And I’d be grateful if you could fish out Lord Whitlow, if there’s any of him left. His wife’s been asking.”',
    ],
    choices: [{ text: 'Go to the Great Bath', to: 'great_bath' }],
  },
  great_bath: {
    redirect: [{ if: { flag: 'busy', notFlag: 'duchessCame', ...STILL }, effects: [{ flag: 'duchessCame' }], to: 'duchess' }],
    text: (c) => [
      c.flags.blobGone ? 'The Great Bath is a Roman pool the size of a ballroom, with stone steps and pillars. The blob is gone, and it is just a bath again.'
        : c.flags.dropped ? `The Great Bath is a Roman pool the size of a ballroom, steaming, with a hole in the glass roof above it. The blob lies on the tiles beside it where it fell, a great quivering heap, shrinking.${asleep(c)}`
        : c.flags.polluted ? `The Great Bath is a Roman pool the size of a ballroom, full to the brim with black oil. The blob lies on the tiles beside it, coughing, a great quivering heap the size of a haycart.${asleep(c)}`
        : c.flags.drained ? `The Great Bath is a Roman pool the size of a ballroom, with stone steps and pillars. It is empty of water now, and the blob lies on the tiles at the bottom, a great quivering heap the size of a haycart, shrinking.${asleep(c)}`
        : c.flags.salted ? 'The Great Bath is a Roman pool the size of a ballroom, steaming. The water is cloudy with salt, and the blob is in trouble: a milky, shrinking lump at the deep end.'
        : `The Great Bath is a Roman pool the size of a ballroom, steaming, with stone steps and pillars. The water is perfectly clear, and perfectly still. At the bottom, among the tiles, lie ${[['three wedding rings'], c.flags.tiaraTaken ? [] : ['a tiara'], ['a set of false teeth']].flat().reduce((s, x, i, xs) => (i === 0 ? x : i === xs.length - 1 ? `${s} and ${x}` : `${s}, ${x}`), '')}. They are not at the bottom. They are floating, very slowly, three feet up, inside something you can’t see.`,
      c.flags.blobGone || c.flags.dropped || c.flags.polluted || c.flags.drained || c.flags.salted || c.flags.whitlow ? '' : 'So is Lord Whitlow. He hangs in the middle of the bath in his nightshirt, all of him, with his eyes shut and a smile on his face. Every so often, a bubble comes out of his nose.',
      c.flags.blobGone || c.flags.dropped || c.flags.polluted || c.flags.drained || c.flags.salted || !duchessIn(c) ? '' : `${c.flags.whitlow ? 'So is' : 'Beside him floats'} the Duchess of Fenwick, in her bathing costume, eyes shut, looking happier than anybody has ever seen her look. Mr Bubbleby is having palpitations by the door.`,
    ].filter(Boolean),
    choices: [
      { text: 'Go to the pump room, to see about draining it', to: 'pump_room', effects: [{ flag: 'busy' }], show: { none: [{ flag: 'drained' }, { flag: 'dropped' }, { flag: 'salted' }, { flag: 'polluted' }, { flag: 'blobGone' }] } },
      { text: 'Look in the treatment rooms', to: 'treatments', effects: [{ flag: 'busy' }], show: { notFlag: 'saltsFound' } },
      { text: 'Pour the Epsom salts into the bath', to: 'salt_bath', if: { flag: 'saltsFound', flagText: 'the Epsom salts' }, show: { none: [{ flag: 'drained' }, { flag: 'dropped' }, { flag: 'salted' }, { flag: 'polluted' }, { flag: 'blobGone' }] } },
      { text: 'Fish for the jewels with your pole', test: { stat: 'Dex', dd: 10, skill: ['skulduggery'] },
        crit: { text: 'You hook the tiara out of the blob, and on the way up the pole snags a duchess’s earring as well, which she lost forty years ago and has been complaining about ever since.', effects: [{ gold: 30 }] },
        critFail: { text: 'You lower your pole into the bath, very slowly, and the blob takes hold of the other end, very slowly, and pulls.' },
        pass: 'fished', fail: 'blob_fight', if: { item: 'pole' }, show: { none: [{ flag: 'fished' }, { flag: 'drained' }, { flag: 'dropped' }, { flag: 'salted' }, { flag: 'polluted' }, { flag: 'blobGone' }] } },
      { text: 'Cast Telekinesis, and lift the tiara out of the blob from the side of the bath', cast: 'telekinesis', pass: 'fished_tk', fail: 'blob_fight', show: { none: [{ flag: 'fished' }, { flag: 'drained' }, { flag: 'dropped' }, { flag: 'salted' }, { flag: 'polluted' }, { flag: 'blobGone' }] } },
      { text: 'Cast Aqualung on yourself, and swim into the blob after Lord Whitlow', cast: 'aqualung', pass: 'blob_swim', fail: 'blob_fight', show: { none: [{ flag: 'whitlow' }, { flag: 'drained' }, { flag: 'dropped' }, { flag: 'salted' }, { flag: 'polluted' }, { flag: 'blobGone' }] } },
      { text: 'Cast Descend on the blob', cast: 'descend', pass: 'blob_dropped', fail: 'blob_fight', critFail: 'blob_ascends', show: { none: [{ flag: 'drained' }, { flag: 'dropped' }, { flag: 'salted' }, { flag: 'polluted' }, { flag: 'blobGone' }] } },
      { text: 'Cast Pollute on the Great Bath', cast: 'pollute', pass: 'polluted', fail: 'blob_fight', critFail: 'blob_blessed', show: { none: [{ flag: 'drained' }, { flag: 'dropped' }, { flag: 'salted' }, { flag: 'polluted' }, { flag: 'blobGone' }] } },
      { text: 'Wade in and fight it', to: 'blob_fight', show: { none: [{ flag: 'drained' }, { flag: 'dropped' }, { flag: 'salted' }, { flag: 'polluted' }, { flag: 'blobGone' }] } },
      { text: 'Finish it off', to: 'blob_weak', show: { any: [{ flag: 'drained' }, { flag: 'dropped' }, { flag: 'salted' }, { flag: 'polluted' }], notFlag: 'blobGone' } },
      { text: 'Report to Mr Bubbleby', to: 'season' },
    ],
  },
  duchess: {
    text: (c) => [
      'There is a commotion in the lobby, and Mr Bubbleby comes through the door backwards, bowing. “Your Grace,” he is saying. “Your Grace, we weren’t expecting you until— the season doesn’t open until— Your Grace—”',
      'Behind him comes the Duchess of Fenwick: a large, determined woman in a bathing costume like a bell tent, with a lorgnette in one hand and a towel over her arm. “I came a day early,” she says, “to avoid the crowds.” She looks at the Great Bath through her lorgnette. “It looks delicious.” And she sets off for the steps.',
      c.flags.whitlow ? '' : 'She doesn’t seem to have noticed Lord Whitlow.',
    ].filter(Boolean),
    choices: [
      { text: 'Blow your whistle, and shout “Everybody out of the water!”', to: 'kept_whistle', if: { item: 'whistle' } },
      { text: 'Padlock the gate to the bath steps in front of her', to: 'kept_padlock', if: { item: 'padlock' }, effects: [{ lose: 'padlock' }] },
      { text: 'Tell her the bath is closed for cleaning', test: { stat: 'Cha', dd: 10, skill: ['lying'], profs: ['Envoy'], why: 'you can lie to anybody with a title' },
        crit: { text: 'You tell her so gravely that she thanks you, and says that she has always admired people who clean things.' },
        critFail: { text: 'You tell her the bath is closed for cleaning. She looks at the perfectly clear water, and at you, and says it looks very clean already.' },
        pass: 'kept_talk', fail: 'duchess_in' },
      { text: 'Recommend a mud treatment first, for the complexion', test: { stat: 'Cha', dd: 8, skill: ['social', 'medicine'], profs: ['Alchemist'], why: 'you can talk about treatments' },
        crit: { text: 'You recommend the mud so warmly that she books a course of twelve, and Mr Bubbleby, behind her, mouths a figure at you.', effects: [{ gold: 20, msg: 'Mr Bubbleby slips you 20GP commission.' }] },
        critFail: { text: 'You recommend a mud treatment for the complexion. The Duchess asks what is wrong with her complexion.' },
        pass: 'kept_mud', fail: 'duchess_in' },
      { text: 'Throw your voice into the tea room, as a waiter: “Cream tea is served, Your Grace!”', cast: 'voice', pass: 'kept_tea', fail: 'duchess_in' },
      { text: 'Cast Command on her: “Take tea first”', cast: 'command', pass: 'kept_tea', fail: 'duchess_in' },
      { text: 'Cast Wipe on her, so she forgets she came early', cast: 'wipe', pass: 'kept_wiped', fail: 'duchess_in', critFail: 'duchess_confesses' },
      { text: 'Let her get on with it', to: 'duchess_in' },
    ],
  },
  kept_whistle: {
    text: ['You blow your whistle, long and shrill, and bellow “EVERYBODY OUT OF THE WATER!” Sixty years of seaside holidays have taught the Duchess to obey a whistle. She stops dead on the top step, turns round and goes to sit in a deckchair with her towel on her knees, waiting to be told she can go back in. You don’t tell her.'],
    choices: [{ text: 'Back to the Great Bath', to: 'great_bath' }],
  },
  kept_padlock: {
    text: ['You get to the little iron gate at the top of the bath steps just ahead of her, and snap your padlock on it. The Duchess rattles it, and looks at you through her lorgnette for a long time. “I shall be in the tea room,” she says, “writing to the newspapers.”'],
    choices: [{ text: 'Back to the Great Bath', to: 'great_bath' }],
  },
  kept_talk: {
    text: ['“Closed for cleaning,” says the Duchess. “Quite right. One hears such things about bathwater.” She lets Mr Bubbleby lead her away to the tea room, and he looks back at you over his shoulder, mouthing “Hurry.”'],
    choices: [{ text: 'Back to the Great Bath', to: 'great_bath' }],
  },
  kept_mud: {
    text: ['The Duchess allows herself to be led away to the mud room, where she will be wrapped up in warm mud like a pie for the rest of the afternoon. Mr Bubbleby looks back at you over his shoulder, mouthing “Hurry.”'],
    choices: [{ text: 'Back to the Great Bath', to: 'great_bath' }],
  },
  kept_tea: {
    text: ['The Duchess stops on the top step. “Tea,” she says, as if it had been her own idea, and turns round and sails off to the tea room, with Mr Bubbleby trotting behind her. He looks back at you over his shoulder, mouthing “Hurry.”'],
    choices: [{ text: 'Back to the Great Bath', to: 'great_bath' }],
  },
  kept_wiped: {
    text: ['The Duchess stops on the top step and blinks. She looks round at the spa as if she has never seen it before. “The season doesn’t open until Saturday, surely,” she says to Mr Bubbleby. “What on earth am I doing here in my costume?” She goes back out to her carriage, very puzzled, and drives back to her hotel to wait.'],
    choices: [{ text: 'Back to the Great Bath', to: 'great_bath' }],
  },
  duchess_confesses: {
    text: ['Your god scorns you. Instead of forgetting, the Duchess relives her most recent sins, out loud, on the top step: queue-jumping at the races, cheating at whist, and coming to the spa a day early so that nobody else would get in the water first. She is not in the least ashamed of any of it, and she goes straight down the steps to prove it.'],
    choices: [{ text: 'Watch', to: 'duchess_in' }],
  },
  duchess_in: {
    on: [{ flag: 'duchessIn' }],
    text: (c) => [
      `The Duchess goes down the steps into the Great Bath with a sigh like a ship being launched, and lies back in the water. The water closes over her, gently, and lifts her off her feet, and carries her out into the middle${c.flags.whitlow ? '' : ', beside Lord Whitlow'}, where she stops, with her eyes shut and a smile on her face. A bubble comes out of her nose.`,
      'Mr Bubbleby sits down on the floor. “Get her out,” he whispers. “Please. Before anybody finds out.”',
    ],
    choices: [{ text: 'Back to the Great Bath', to: 'great_bath' }],
  },
  pump_room: {
    text: (c) => ['The pump room is full of pipes, wheels and a great brass valve marked DRAIN, rusted solid. Beside it, a notice: IN CASE OF EMERGENCY, OPEN SLOWLY.', c.flags.knowsSalt ? 'In the corner, the elderly pump-man is asleep again in his deckchair. He has said his piece.' : 'In the corner, an elderly pump-man is asleep in a deckchair.'],
    choices: [
      { text: 'Wake the pump-man with your smelling salts', to: 'pumpman', if: { item: 'salts' }, show: { notFlag: 'knowsSalt' } },
      { text: 'Wake the pump-man', test: { stat: 'Cha', dd: 6, skill: ['social'] },
        crit: { text: 'You wake him so gently that he thinks you are his daughter, and gives you the toffee he keeps for her. It’s still good. Toffee is.', effects: [{ heal: 'd4' }] },
        critFail: { text: 'You shake the pump-man by the shoulder. He sits up, swings, and hits you with his ear trumpet without opening his eyes.', effects: [{ damage: 1, from: 'The ear trumpet' }] },
        pass: 'pumpman', fail: 'pumpman_snores', show: { notFlag: 'knowsSalt' } },
      { text: 'Lever the valve open with your pry bar', test: { stat: 'Str', dd: 8, skill: ['bruteforce'] },
        crit: { text: 'The valve flies open, and two thousand years of Roman bathwater goes roaring away, and a moment later a handful of Roman gold comes spinning up out of the pipe and into your hand.', effects: [{ gold: 25 }] },
        critFail: { text: 'You lever the valve with everything you have, and the pry bar bends, and you discover that brass, in the end, is stronger than you.' },
        pass: 'drain', fail: 'valve_stuck', if: { item: 'prybar' } },
      { text: 'Oil the valve with your flask of oil, then turn it', to: 'drain', if: { item: 'oil' }, effects: [{ lose: 'oil' }] },
      { text: 'Heave on the wheel', test: { stat: 'Str', dd: 12, skill: ['bruteforce'] },
        crit: { text: 'You heave on the wheel and it spins like a top, and the pump-man sits bolt upright in his deckchair and salutes you as if you were the Emperor.' },
        critFail: { text: 'You heave on the wheel until your face goes purple. The notice beside it says OPEN SLOWLY. You are, but not in the way it means.' },
        pass: 'drain', fail: 'valve_stuck' },
      { text: 'Back to the Great Bath', to: 'great_bath' },
    ],
  },
  pumpman_snores: {
    text: ['The pump-man opens one eye, says “Saturday,” and closes it again.'],
    choices: [{ text: 'Back to the valve', to: 'pump_room' }],
  },
  pumpman: {
    text: ['The pump-man sits up with a snort. “The drain? Rusted up since the Romans,” he says. “Needs a drop of oil, or a good lever. Or both.” He looks at you shrewdly. “It’s that thing in the bath, isn’t it? It hates salt, you know. Spat out a pickled egg once.” He goes back to sleep.'],
    on: [{ flag: 'knowsSalt' }],
    choices: [{ text: 'Back to the valve', to: 'pump_room' }],
  },
  valve_stuck: {
    on: [{ damage: 'd4', from: 'The valve' }],
    text: ['The wheel doesn’t turn. Your back does, a little.'],
    choices: [{ text: 'Try something else', to: 'pump_room' }],
  },
  drain: {
    on: [{ flag: 'drained' }],
    text: (c) => [`The valve groans open. Somewhere under your feet, two thousand years of bathwater roars away down a Roman drain. Back in the Great Bath, the water level drops, and drops, and there it is: a great clear lump of jelly, the size of a haycart, quivering on the tiles, with ${c.flags.tiaraTaken ? '' : 'a tiara in it, and '}Lord Whitlow’s teeth${!c.flags.whitlow && duchessIn(c) ? ', and, curled up in the middle, Lord Whitlow and the Duchess of Fenwick, still asleep' : !c.flags.whitlow ? ', and, curled up in the middle, Lord Whitlow, still asleep' : duchessIn(c) ? ', and, curled up in the middle, the Duchess of Fenwick, still asleep' : ''}.`],
    choices: [{ text: 'Back to the Great Bath', to: 'great_bath' }],
  },
  treatments: {
    text: (c) => [
      'The treatment rooms are a warren of tiled cubicles: a mud room, a steam room, a leech room and a salt room. The salt room is full of sacks of Epsom salts, for the gout.',
      c.flags.knowsSalt ? 'You remember what the pump-man said about salt.' : '',
    ].filter(Boolean),
    choices: [
      { text: 'Take the sacks of Epsom salts', to: 'salts', show: { notFlag: 'saltsFound' } },
      { text: 'Look in the leech room', to: 'leech_fight', show: { notFlag: 'leechesDone' } },
      { text: 'Back to the Great Bath', to: 'great_bath' },
    ],
  },
  salts: {
    on: [{ flag: 'saltsFound' }],
    text: (c) => [c.flags.knowsSalt ? 'You drag out four sacks of Epsom salts. If the pump-man is right, the blob is going to hate them.' : 'You drag out four sacks of Epsom salts. You’re not sure yet what they’re for, but they are heavy, and expensive, and nobody is watching.'],
    choices: [{ text: 'Back to the Great Bath', to: 'great_bath' }],
  },
  leech_fight: {
    text: ['The leech tank has cracked, and the leeches are out and very keen. They come across the tiles at you like a dropped plate of liquorice.'],
    fight: {
      monsters: [leeches], win: 'leeches_done', flee: { to: 'treatments', label: 'Back out of the leech room' },
      special: [{ label: 'Pour salt from your rations on them', if: { item: 'rations' }, flag: 'leechSalt', text: 'The leeches curl up and drop off everything.', win: true }],
    },
  },
  leeches_done: {
    on: [{ flag: 'leechesDone' }, { gold: 30, msg: 'Stuck to the bottom of the tank: a guest’s purse, 30GP.' }], onceOnly: true,
    text: ['The leech room is quiet. You check yourself for leeches, and find two, and take them off, and check again.'],
    choices: [{ text: 'Back to the treatment rooms', to: 'treatments' }],
  },
  salt_bath: {
    on: [{ flag: 'salted' }, { if: { flag: 'duchessIn' }, flag: 'duchessOut' }, { if: { notFlag: 'tiaraTaken' }, flag: 'saltTiara' }, { if: { notFlag: 'tiaraTaken' }, item: 'tiara', msg: 'You fish the tiara out of the salty water: 120GP of diamonds.' }, { flag: 'tiaraTaken' }],
    text: (c) => [`You slit the sacks and pour the salt into the Great Bath. For a moment, nothing. Then the water starts to heave. The blob writhes, shrinks and turns milky. It spits out a wedding ring. Then another.${c.flags.saltTiara ? ' Then a tiara.' : ''}${c.flags.whitlow ? ' Then a set of false teeth, with feeling.' : ' Then a set of false teeth. Then, with a noise like a drain clearing, Lord Whitlow, who is alive, furious and very clean.'}${c.flags.duchessIn ? ' Last of all, with a noise like a cork leaving a bottle, it spits out the Duchess of Fenwick, who sits on the steps and demands to know who put salt in her bath.' : ''}`],
    choices: [
      { text: 'Help Lord Whitlow out of the bath', to: 'whitlow', show: { notFlag: 'whitlow' } },
      { text: 'Back to the Great Bath', to: 'great_bath', show: { flag: 'whitlow' } },
    ],
  },
  whitlow: {
    on: [{ flag: 'whitlow' }],
    text: ['Lord Whitlow sits on the steps of the bath, wrapped in a towel, wrinkled as a walnut. “Six months,” he says. “Six months in there. It was very relaxing, actually.” He looks at the shrinking blob with something like regret.'],
    choices: [{ text: 'Back to the Great Bath', to: 'great_bath' }],
  },
  polluted: {
    on: [{ flag: 'polluted' }],
    text: (c) => [`The Great Bath turns thick and black and smells of lamps. The blob, which lives on warm clean water, does not like oil at all. It heaves itself out of the bath onto the tiles in a hurry, coughing, and lies there, quivering, a great clear lump the size of a haycart.${asleep(c)}`],
    choices: [{ text: 'Back to the Great Bath', to: 'great_bath' }],
  },
  fished: {
    on: [{ flag: 'fished' }, { flag: 'busy' }, { flag: 'tiaraTaken' }, { item: 'tiara', msg: 'You hook the tiara out of the blob. It’s worth 120GP, and covered in jelly.' }],
    text: ['You lower your pole into the bath, slowly, and hook the tiara out of the middle of something invisible. The water shivers, but doesn’t notice. Not yet.'],
    choices: [{ text: 'Back to the Great Bath', to: 'great_bath' }],
  },
  blob_fight: {
    text: ['The water stands up. The blob rises out of the Great Bath like a wave that has decided not to come down, and comes for you.'],
    fight: { ceiling: 'high',
      key: 'blob', monsters: [blob], win: 'blob_dead', flee: { to: 'great_bath', label: 'Scramble out of the bath' },
      special: [
        { label: 'Throw salt from your rations into it', if: { item: 'rations' }, flag: 'blobSalt', text: 'The blob flinches from the salt and shrinks back.', dmg: '2d6' },
        { label: 'Set fire to it', if: { fire: true }, flag: 'blobFire', text: 'It boils, hissing, where the fire hits.', dmg: '3d6' },
      ],
    },
  },
  blob_weak: {
    text: ['What’s left of the blob heaves itself up off the tiles at you, sluggish and shrinking.'],
    fight: { ceiling: 'high', key: 'blob', monsters: [{ ...blob, hp: 12, note: 'A giant blob, drying out (12 HP); on hit, d8 Str save or take 2d4 more' }], win: 'blob_dead', flee: { to: 'great_bath', label: 'Back off' } },
  },
  blob_dead: {
    on: [{ flag: 'snoadClue' }, { flag: 'blobGone' }, { if: { flag: 'duchessIn' }, flag: 'duchessOut' }, { if: { notFlag: 'tiaraTaken' }, item: 'tiara', msg: 'In what’s left of the blob: a tiara worth 120GP.' }, { gold: 60, msg: 'And three wedding rings: 60GP.' }],
    text: (c) => [
      'The blob slumps, goes cloudy, and comes apart into a great deal of warm water, leaving behind everything it ever swallowed, including a pointed hat with the stars sewn on crooked, which nobody will admit to.',
      c.flags.whitlow ? '' : 'That includes Lord Whitlow, who sits up, gasping, wrinkled as a walnut and clean as a whistle. “Six months,” he says. “It was very relaxing, actually.”',
      duchessIn(c) ? 'It also includes the Duchess of Fenwick, who sits up in the puddle, adjusts her bathing costume, and asks why the water has gone cold.' : '',
    ].filter(Boolean),
    choices: [{ text: 'Report to Mr Bubbleby', to: 'season' }],
  },
  season: {
    end: 'victory',
    on: [
      { if: { flag: 'blobGone' }, gold: 300, uncapped: true, msg: 'Mr Bubbleby pays 300GP, and gives you a season ticket.' },
      { if: { flag: 'blobGone', notFlag: 'duchessIn', any: [{ flag: 'duchessCame' }] }, gold: 50, uncapped: true, msg: 'He adds 50GP for keeping the Duchess out of it.' },
      { if: { any: [{ flag: 'whitlow' }, { flag: 'blobGone' }] }, gold: 50, uncapped: true, msg: 'Lady Whitlow gives you 50GP for her husband. She seems undecided about whether it’s a reward.' },
      { sell: { item: 'tiara', gold: 120, text: 'A jeweller in Sludgeby buys the tiara, no questions asked' } },
    ],
    text: (c) => [
      c.flags.blobGone ? (c.flags.duchessIn ? 'The season opens on Saturday. The Duchess of Fenwick stays for all of it, and tells everybody that she was eaten by the Royal Spa’s famous monster, and rescued, and that nobody else can say that. The Royal Spa has its best year ever.' : 'The season opens on Saturday. The Duchess of Fenwick takes the waters, and comes out with everything she went in with. The Royal Spa has its best year ever.') + ' Lord Whitlow takes a bath there every day, and stays in it for hours, looking wistful.'
        : (c.flags.drained || c.flags.dropped || c.flags.salted || c.flags.polluted) ? `The season opens on Saturday. What’s left of the blob has crept back into the Great Bath, about the size of a dog now, and very sulky.${c.flags.whitlow ? '' : ' On the way, it let go of Lord Whitlow, who no longer fitted. He walked home in his nightshirt and thanked nobody.'}${duchessIn(c) ? ` It let go of the Duchess of Fenwick${c.flags.whitlow ? '' : ' as well'}, who stays for the season out of pride, and on Saturday sits on it by mistake, and it takes her diamond earrings.` : ' The Duchess of Fenwick sits on it by mistake, and it takes her diamond earrings.'} Mr Bubbleby doesn’t pay you.`
        : `The season opens on Saturday with the blob still in the bath. ${duchessIn(c) ? 'The Duchess of Fenwick, who went in a day early, does not come out for six months.' : 'The Duchess of Fenwick goes in, and does not come out for six months.'} When she does, she says it was the best rest she’s ever had, and the Royal Spa becomes the most fashionable place in the land.${c.flags.whitlow ? '' : ' Lord Whitlow is still in there. Nobody likes to disturb him.'}`,
      `You leave Sludgeby with ${c.flags.homeGold ? `${c.flags.homeGold} gold` : 'nothing but the clothes you stand up in'}.`,
    ],
  },
  blob_blessed: {
    text: ['Your god scorns you. Instead of oil, the Great Bath turns to holy water, faintly glowing. The blob has never been so clean. It rises out of the bath, sparkling, refreshed, and in the mood for company.'],
    choices: [{ text: 'Brace yourself', to: 'blob_fight' }],
  },
  fished_tk: {
    on: [{ flag: 'fished' }, { flag: 'busy' }, { flag: 'tiaraTaken' }, { item: 'tiara', msg: 'The tiara floats into your hand. It’s worth 120GP, and covered in jelly.' }],
    text: ['You point at the tiara, and it slides slowly up through the middle of something invisible, out of the water, and across the bath to your hand. The water shivers, but doesn’t notice. Not yet.'],
    choices: [{ text: 'Back to the Great Bath', to: 'great_bath' }],
  },
  blob_swim: {
    on: [{ flag: 'whitlow' }, { flag: 'fished' }, { flag: 'busy' }, { if: { flag: 'duchessIn' }, flag: 'duchessOut' }, { if: { notFlag: 'tiaraTaken' }, item: 'tiara', msg: 'You bring out the tiara too: 120GP of diamonds.' }, { flag: 'tiaraTaken' }],
    text: (c) => ['You take a breath you don’t need, and wade in. Inside the blob it is warm, and very quiet, like being inside a gooseberry. Lord Whitlow is floating in the middle, asleep, with a smile on his face. You take him by the collar and tow him out, and the blob, which has never been entered on purpose before, lets you go out of sheer surprise.', 'Lord Whitlow sits on the steps of the bath, wrapped in a towel, wrinkled as a walnut. “Six months,” he says. “It was very relaxing, actually.”', c.flags.duchessIn ? 'Then you go back in for the Duchess of Fenwick, which takes two trips, and tow her out by the straps of her bathing costume. She doesn’t wake up until she’s on the steps, and then she complains about the service.' : ''].filter(Boolean),
    choices: [{ text: 'Back to the Great Bath', to: 'great_bath' }],
  },
  blob_dropped: {
    on: [{ flag: 'dropped' }],
    text: (c) => ['The blob is launched straight up out of the Great Bath, through the glass roof of the spa and into the sky over the town, where it hangs for a moment, glittering in the sun. Then it comes down again, onto the tiles, from a great height. It spreads. It is a great deal smaller when it pulls itself together, and it is very cross.', !c.flags.whitlow && duchessIn(c) ? 'Lord Whitlow and the Duchess, still inside, sleep through all of it.' : !c.flags.whitlow ? 'Lord Whitlow, still inside, sleeps through all of it.' : duchessIn(c) ? 'The Duchess, still inside, sleeps through all of it.' : ''].filter(Boolean),
    choices: [{ text: 'Finish it off', to: 'blob_weak' }],
  },
  blob_ascends: {
    text: ['Your god scorns you. Instead of being flung into the sky and dropped, the blob can fly. It lifts out of the bath, dripping, and floats over to you, like a jellyfish the size of a haycart, with a thoughtful air.'],
    choices: [{ text: 'Brace yourself', to: 'blob_fight' }],
  },
};

export const DEATH_TEXT = [
  'The blob closes over you, warm and quiet, and you stop worrying about anything. Six months later, they fish out your boots.',
  'Your adventure ends here.',
];
