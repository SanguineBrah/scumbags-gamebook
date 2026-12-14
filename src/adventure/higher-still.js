// HIGHER STILL — Lord Longshanks built his spire into the clouds, and the clouds had people in. For a level 9–10 scumbag.
import { pastFlag, didAdventure } from '../engine/conditions.js';

export const META = {
  tier: 10, id: 'higher-still', title: 'Higher Still', levels: '9–10', final: 'down',
  blurb: 'Lord Longshanks kept building Highmore Spire until it went through the clouds. Up there he found a castle full of cloud giants, who are very tall indeed. He has not been seen since, and the giants are throwing his furniture at the town. His brother, Lord Shortshanks, will pay 500 gold to have him brought down. The giants have a golden harp, too, if you’re going anyway.',
};

const hound = { name: 'Cloud hound', lvl: 8, hp: 24, range: 'engaged', note: 'A giant’s dog, made of grey fog and teeth (24 HP)' };
const nimbus = { name: 'Lord Nimbus', lvl: 10, hp: 40, range: 'engaged', dmg: '2d10', note: 'A cloud giant, ninety feet tall (40 HP); fists like falling houses (2d10)' };

const REUNION = (c) => {
  const p = (f) => pastFlag(c, 'tall-order', f);
  if (p('sold_hat')) return 'Lord Shortshanks looks at you closely. “You’re the one who stole the Lofty Hat,” he says. “My brother described you very carefully. He has offered a reward for you for years.” He smiles. “I paid half of it. Best money I ever spent.”';
  if (p('sold_diary')) return '“I bought my brother’s diary, you know,” says Lord Shortshanks. “Five foot two. I had it read out at the midwinter dinner.” He sighs. “He’s still my brother.”';
  if (didAdventure(c, 'tall-order')) return '“You’ve been to the Spire before,” says Lord Shortshanks, looking at you shrewdly. “I can tell. You’ve got the look of somebody who’s been looked down on.”';
  return '';
};

export const SECTIONS = {
  start: {
    text: (c) => [
      'Highmore Spire no longer has a top. It goes up through the clouds and doesn’t come back. Every so often, something comes down out of the cloud: a wardrobe, a chaise longue, a portrait of Lord Longshanks forty feet high, which flattens a cow.',
      'Lord Shortshanks, the Lord’s younger brother, is six foot four, and has never let his brother forget it. He stands at the foot of the Spire with his hands behind his back.',
      REUNION(c),
      '“The giants have him,” he says. “Five hundred gold to bring him down. Alive. Mostly alive. He’s family.”',
    ].filter(Boolean),
    choices: [{ text: 'Start climbing', to: 'climb' }],
  },
  climb: {
    text: ['The scaffolding goes up three miles. Halfway, there’s a builders’ hoist, a platform on a rope and pulley, abandoned when the builders saw what was at the top. The rest is ladders, wind and wardrobes falling past.'],
    choices: [
      { text: 'Climb with your climbing gear', test: { as: ['climb'], stat: 'Str', dd: 6, skill: ['athletics'] },
        crit: { text: 'You dodge a falling wardrobe without breaking step. In the cloud at the top sits the builders’ pay chest, abandoned, with their wages still in it.', effects: [{ gold: 40 }] },
        critFail: { text: 'A mile up, you clip your safety line to the scaffolding, and then to yourself, and then to a passing sideboard.' },
        pass: 'clouds', fail: 'climb_fall', if: { item: 'climbing' } },
      { text: 'Haul yourself up on the builders’ hoist', test: { as: ['climb'], stat: 'Str', dd: 10, skill: ['athletics', 'bruteforce'], mods: [{ if: { item: 'rope' }, dd: 6 }] },
        crit: { text: 'You dodge a falling wardrobe without breaking step. In the cloud at the top sits the builders’ pay chest, abandoned, with their wages still in it.', effects: [{ gold: 40 }] },
        critFail: { text: 'You haul yourself up on the hoist, which works perfectly, and brings the counterweight down past you on the other rope, at speed, followed by the pulley.' },
        pass: 'clouds', fail: 'climb_fall' },
      { text: 'Hammer in iron spikes as footholds where the ladders are missing', test: { as: ['climb'], stat: 'Str', dd: 8, skill: ['athletics'] },
        crit: { text: 'You dodge a falling wardrobe without breaking step. In the cloud at the top sits the builders’ pay chest, abandoned, with their wages still in it.', effects: [{ gold: 40 }] },
        critFail: { text: 'You hammer in a spike, stand on it, and hammer in the next one. The first one is not where you left it.' },
        pass: 'clouds', fail: 'climb_fall', if: { item: 'spikes' }, effects: [{ lose: 'spikes' }] },
      { text: 'Just climb', test: { as: ['climb'], stat: 'Str', dd: 12, skill: ['athletics'] },
        crit: { text: 'You dodge a falling wardrobe without breaking step. In the cloud at the top sits the builders’ pay chest, abandoned, with their wages still in it.', effects: [{ gold: 40 }] },
        critFail: { text: 'You just climb. You don’t look down. You don’t look up, either, which is where the sideboard is.' },
        pass: 'clouds', fail: 'climb_fall' },
      { text: 'Cast Ascend, and float up through the cloud', cast: 'ascend', pass: 'clouds', fail: 'climb', critFail: 'climb_descend' },
      { text: 'Cast Perambulate, and walk up the side of the Spire', cast: 'perambulate', pass: 'clouds', fail: 'climb' },
    ],
  },
  climb_fall: {
    on: [{ damage: '3d6', from: 'The Spire' }],
    text: ['A falling sideboard takes you off a ladder a mile up. You land on scaffolding two hundred feet below, which is lucky, considering.'],
    choices: [{ text: 'Climb again', to: 'climb' }],
  },
  clouds: {
    text: (c) => [
      'You come up through the cloud into blinding sunshine. The cloud is solid, more or less, like walking on a mattress. Ahead stands a castle of white stone, so big that you can’t see the top of the door. Lord Longshanks’ unfinished spire sticks up through the cloud beside its moat, like a toothpick.',
      c.flags.houndGone ? '' : 'Between you and the door, a grey shape the size of a barn lifts its head out of the fog: a cloud hound, made of mist and teeth.',
    ].filter(Boolean),
    choices: [
      { text: 'Throw it your rations', to: 'hound_fed', if: { item: 'rations' }, show: { notFlag: 'houndGone' } },
      { text: 'Blow it away with your bellows', to: 'hound_blown', if: { item: 'bellows' }, show: { notFlag: 'houndGone' } },
      { text: 'Creep past it in the fog', test: { as: ['stalk'], stat: 'Dex', dd: 10, skill: ['skulduggery'] },
        crit: { text: 'You creep past the cloud hound so quietly that it never stirs, and you take the bone it was chewing, which turns out to be a giant’s silver spoon.', effects: [{ gold: 30 }] },
        critFail: { text: 'You creep past in the fog. The fog, which is the cloud hound’s breath, follows you.' },
        pass: 'castle', fail: 'hound_fight', show: { notFlag: 'houndGone' } },
      { text: 'Cast Shroud and walk past it in your own darkness', cast: 'shroud', pass: 'castle', fail: 'hound_fight', critFail: 'hound_lit', show: { notFlag: 'houndGone' } },
      { text: 'Fight it', to: 'hound_fight', show: { notFlag: 'houndGone' } },
      { text: 'Go into the castle', to: 'castle', show: { flag: 'houndGone' } },
    ],
  },
  hound_fed: {
    on: [{ flag: 'houndGone' }, { lose: 'rations' }],
    text: ['The cloud hound sniffs your rations, eats them, and rolls over on its back to have its belly scratched, which is like scratching a fog bank. It doesn’t bother you again.'],
    choices: [{ text: 'Go into the castle', to: 'castle' }],
  },
  hound_blown: {
    on: [{ flag: 'houndGone' }],
    text: ['You pump your bellows at it. It is made of cloud. It comes apart in a long grey streamer and blows away over the castle wall, whimpering.'],
    choices: [{ text: 'Go into the castle', to: 'castle' }],
  },
  hound_fight: {
    text: ['The cloud hound comes at you out of the fog, all teeth.'],
    fight: { outdoors: true, monsters: [hound], win: 'hound_down', flee: { to: 'climb', label: 'Drop back down through the cloud' } },
  },
  hound_down: {
    on: [{ flag: 'houndGone' }],
    text: ['The cloud hound comes apart into mist and drifts away, and you are alone in the sunshine.'],
    choices: [{ text: 'Go into the castle', to: 'castle' }],
  },
  castle: {
    text: (c) => [
      'You go under the door. The hall of the cloud giants is a valley with a roof. A fire burns in a hearth the size of a church. In an armchair by the fire, ninety feet tall, sleeps Lord Nimbus, cloud giant, with a newspaper over his face.',
      c.flags.longshanksFree ? 'Lord Longshanks is with you, clinging to your arm, very quiet.' : 'On the mantelpiece, in a birdcage, sits a small, furious man in an enormous coat: Lord Altimus Longshanks. Beside the cage, on a velvet cushion, a golden harp plays to itself, softly.',
    ],
    choices: [
      { text: 'Climb the mantelpiece', test: { as: ['climb'], stat: 'Str', dd: 10, skill: ['athletics'], mods: [{ if: { item: 'rope' }, dd: 8 }, { if: { anyItem: ['climbing', 'spikes'] }, dd: 6 }] },
        crit: { text: 'You climb the mantelpiece so neatly, up the carvings, that you have time to pocket a giant’s cufflink on the way. It is the size of a dinner plate, and solid gold.', effects: [{ gold: 40 }] },
        critFail: { text: 'You climb the mantelpiece, using a giant’s pipe as a handhold. It is still alight.' },
        pass: 'mantel', fail: 'mantel_fall', show: { notFlag: 'longshanksFree' } },
      { text: 'Throw your voice so the giant thinks someone’s at the door', cast: 'voice', pass: 'giant_out', fail: 'giant_wakes', show: { notFlag: 'giantOut' } },
      { text: 'Cast Freeze time, and climb the mantelpiece while the world stands still', cast: 'freeze', pass: 'mantel', fail: 'mantel_fall', show: { notFlag: 'longshanksFree' } },
      { text: 'Cast Humble on Lord Nimbus while he sleeps', cast: 'humble', pass: 'giant_humbled', fail: 'giant_wakes', critFail: 'giant_emboldened', show: { notFlag: 'giantOut' } },
      { text: 'Get out, with Lord Longshanks', to: 'escape', show: { flag: 'longshanksFree' } },
      { text: 'Give up and go back down', to: 'escape', show: { notFlag: 'longshanksFree' } },
    ],
  },
  giant_out: {
    on: [{ flag: 'giantOut' }],
    text: ['“Delivery,” says a voice at the door, in the general direction of the giant. Lord Nimbus snorts awake, puts down his newspaper, and goes to see, which takes a while, as the door is a quarter of a mile away.'],
    choices: [{ text: 'Climb the mantelpiece while he’s gone', to: 'mantel' }],
  },
  mantel_fall: {
    on: [{ damage: '2d6', from: 'The mantelpiece' }],
    text: ['You fall off the mantelpiece into the giant’s slipper. It is warm, and it smells terrible. In the armchair above you, Lord Nimbus stirs.'],
    choices: [{ text: 'Try again, very quietly', to: 'castle' }],
  },
  mantel: {
    text: (c) => [
      'On the mantelpiece, Lord Longshanks stands up in his birdcage, appalled to see you.',
      pastFlag(c, 'tall-order', 'sold_hat') ? '“YOU,” he says. “The hat thief. Of all the people.” He thinks about it. “Get me out, and I’ll drop the charges.”' : '“Get me out,” he hisses. “They feed me crumbs. They call me Tiny. TINY.”',
      c.flags.harp ? 'The birdcage has a little brass padlock on the door. Beside it, the velvet cushion where the harp sat is empty.' : 'The birdcage has a little brass padlock on the door. The golden harp, on its cushion, has stopped playing, and is watching you.',
    ],
    choices: [
      { text: 'Pick the birdcage lock', test: { stat: 'Dex', dd: 8, skill: ['skulduggery'] },
        crit: { text: 'You pick the lock so quietly that the harp, which was watching, gives you a little round of applause on its strings, very softly.' },
        critFail: { text: 'You pick the lock, and Lord Longshanks, who has very strong views on locksmithing, tells you how to do it properly, out loud.' },
        pass: 'freed', fail: 'harp_screams', if: { item: 'tools' } },
      { text: 'Melt the birdcage lock with acid', to: 'freed', if: { item: 'acid' }, effects: [{ lose: 'acid' }] },
      { text: 'Cast Knock on the birdcage lock', cast: 'knock', pass: 'freed', fail: 'harp_screams' },
      { text: 'Bend the bars apart', test: { stat: 'Str', dd: 10, skill: ['bruteforce'], mods: [{ if: { item: 'prybar' }, dd: 6 }] },
        crit: { text: 'You bend the bars apart so easily that Lord Longshanks is quite put out, and asks why nobody thought of that before.' },
        critFail: { text: 'You bend the bars apart, and they spring back together with a twang, like the biggest harp string in the world, which annoys the harp.' },
        pass: 'freed', fail: 'harp_screams' },
      { text: 'Steal the harp as well', to: 'harp', show: { notFlag: 'harp' } },
    ],
  },
  harp: {
    text: ['The golden harp sees your hand coming, and draws breath to scream. A singing harp makes a very loud scream.'],
    choices: [
      { text: 'Stuff your glue in its strings', to: 'harp_got', if: { item: 'glue' }, effects: [{ lose: 'glue' }] },
      { text: 'Wrap it in your tent before it can scream', test: { stat: 'Dex', dd: 6, skill: ['skulduggery'] },
        crit: { text: 'You wrap the harp up so fast that it doesn’t even get a note out, and from inside the tent comes a small, muffled, furious hum.' },
        critFail: { text: 'You wrap the harp in your tent before it can scream. It has a very good scream, and the tent turns out to have been a very good drum.' },
        pass: 'harp_got', fail: 'harp_screams', if: { item: 'tent' } },
      { text: 'Cast Silence on it', cast: 'silence', pass: 'harp_got', fail: 'harp_screams', critFail: 'harp_tongues' },
      { text: 'Grab it and hope', test: { stat: 'Dex', dd: 12, skill: ['skulduggery'] },
        crit: { text: 'You grab it and hope, and the harp, taken by surprise, hiccups instead of screaming, and then can’t stop.' },
        critFail: { text: 'You grab it, and hope, and then hope harder, as it takes a breath.' },
        pass: 'harp_got', fail: 'harp_screams' },
      { text: 'Leave it', to: 'mantel' },
    ],
  },
  harp_got: {
    on: [{ flag: 'harp' }, { item: 'harp', msg: 'The golden harp takes three significant item slots, and it hums sulkily.' }],
    text: ['The harp makes a muffled noise like a choir with its mouth full, and gives up. It’s yours.'],
    choices: [{ text: 'Back to the birdcage', to: 'mantel' }],
  },
  harp_screams: {
    redirect: [{ if: { flag: 'giantDown' }, to: 'harp_ignored' }],
    text: (c) => [c.flags.giantBack
      ? 'The harp screams: a chord like every church bell in the world dropped down a well. A quarter of a mile away, at the door, Lord Nimbus turns round. He is back at the fireplace in four strides.'
      : 'The harp screams: a chord like every church bell in the world dropped down a well. In the armchair, Lord Nimbus sits up, and the newspaper slides off his face.'],
    on: [{ unflag: 'giantBack' }, { if: { flag: 'giantOut' }, flag: 'giantBack' }, { unflag: 'giantOut' }],
    choices: [{ text: 'Face him', to: 'giant_wakes' }],
  },
  harp_ignored: {
    text: ['The harp screams: a chord like every church bell in the world dropped down a well. On the floor of the hall, Lord Nimbus puts his hands over his ears and doesn’t get up. He has had enough for one day.'],
    choices: [{ text: 'Back to the birdcage', to: 'mantel' }],
  },
  freed: {
    on: [{ flag: 'longshanksFree' }],
    text: ['The birdcage door swings open. Lord Longshanks climbs out, brushes himself down, and looks up at the sleeping giant with an expression of profound personal grievance. “Ninety feet,” he says. “It isn’t fair.” He takes your arm.'],
    choices: [{ text: 'Get down and get out', to: 'escape' }],
  },
  giant_wakes: {
    text: ['Lord Nimbus looks down at you from ninety feet up, rubbing his eyes. “ANOTHER TINY,” he says, delighted, and reaches for you.'],
    choices: [
      { text: 'Tell him you’ve come to buy Lord Longshanks', test: { stat: 'Cha', dd: 10, skill: ['social', 'lying'], profs: ['Envoy'], why: 'you can deal with anybody' },
        crit: { text: 'You make such a good offer that Lord Nimbus haggles you down, which no customer has ever done to a giant, and he’s so pleased that he throws in Lord Longshanks’s little hat.' },
        critFail: { text: 'You tell him you’ve come to buy Lord Longshanks. He asks how much you are.' },
        pass: 'bought', fail: 'giant_fight' },
      { text: 'Cast Tongues on yourself, and haggle with him in Cloud Giant', cast: 'tongues', pass: 'bought', fail: 'giant_fight', critFail: 'giant_silent' },
      { text: 'Cast Command on him: “Put us down”', cast: 'command', pass: 'giant_commanded', fail: 'giant_fight' },
      { text: 'Throw pocket sand in his eyes and run', to: 'escape', if: { item: 'pocketsand' }, effects: [{ lose: 'pocketsand' }, { flag: 'giantBlind' }] },
      { text: 'Fight him', to: 'giant_fight' },
      { text: 'Run', to: 'escape' },
    ],
  },
  bought: {
    on: [{ flag: 'longshanksFree' }, { flag: 'bought' }],
    text: ['Lord Nimbus considers your offer, and then Lord Longshanks, and then your offer. “HE IS VERY RUDE,” he says at last. “AND HE KEEPS MEASURING THINGS. TAKE HIM.” He opens the birdcage with one finger and drops the Lord into your arms. “NO CHARGE.”'],
    choices: [{ text: 'Get down and get out', to: 'escape' }],
  },
  giant_fight: {
    text: ['Lord Nimbus gets up out of his chair, which takes a while, and is very bad news.'],
    fight: { ceiling: 'high',
      monsters: [nimbus], win: 'giant_down', flee: { to: 'escape', label: 'Run for the door' },
      special: [{ label: 'Throw caltrops under his bare feet', if: { item: 'caltrops' }, flag: 'caltropsGiant', text: 'A ninety-foot giant in his socks treads on your caltrops, hops, and sits down on his own fire.', dmg: '3d6', stun: 1 }],
    },
  },
  giant_down: {
    on: [{ flag: 'giantDown' }],
    text: ['Lord Nimbus sits down on the floor of his hall, very hard, and the whole castle shakes. Clouds fall off it. He looks at you, and decides you are not a tiny after all. “ALL RIGHT,” he says. “TAKE WHAT YOU WANT.”'],
    choices: [{ text: 'Back to the mantelpiece', to: 'mantel' }],
  },
  escape: {
    text: (c) => [
      c.flags.longshanksFree ? 'You run for the door with Lord Longshanks under one arm, and dive back down through the cloud onto the scaffolding.' : 'You run for the door, and dive back down through the cloud onto the scaffolding, alone.',
      c.flags.giantBlind ? 'Above you, Lord Nimbus is still rubbing his eyes and bellowing. He couldn’t find you now if you were in his pocket.'
        : c.flags.bought || c.flags.giantDown || c.flags.giantOut ? '' : 'Above you, a great hand comes down through the cloud, feeling for you along the scaffold.',
    ].filter(Boolean),
    choices: [
      { text: 'Hack through the top of the scaffolding behind you', test: { stat: 'Str', dd: 8, skill: ['bruteforce'], mods: [{ if: { anyItem: ['pick', 'prybar'] }, dd: 4 }] },
        crit: { text: 'You hack through the scaffolding with one blow, and the whole top of it comes away into the cloud, and the giant’s hand, feeling for you, closes on a ladder.' },
        critFail: { text: 'You hack through the scaffolding with great energy. You are standing on the side you hacked off.' },
        pass: 'down', fail: 'hand', show: { none: [{ flag: 'bought' }, { flag: 'giantDown' }, { flag: 'giantOut' }, { flag: 'giantBlind' }] } },
      { text: 'Slide down the hoist rope', test: { stat: 'Dex', dd: 8, save: true },
        crit: { text: 'You slide down the hoist rope so fast that you arrive at the bottom before the giant’s hand has finished feeling for you at the top.' },
        critFail: { text: 'You slide down the hoist rope, and the hoist, which is attached to it, slides down after you.' },
        pass: 'down', fail: 'hand', show: { none: [{ flag: 'bought' }, { flag: 'giantDown' }, { flag: 'giantOut' }, { flag: 'giantBlind' }] } },
      { text: 'Cast Ascend, and float down out of reach', cast: 'ascend', pass: 'down', fail: 'hand', critFail: 'escape_descend', show: { none: [{ flag: 'bought' }, { flag: 'giantDown' }, { flag: 'giantOut' }, { flag: 'giantBlind' }] } },
      { text: 'Climb down', to: 'down', show: { any: [{ flag: 'bought' }, { flag: 'giantDown' }, { flag: 'giantOut' }, { flag: 'giantBlind' }] } },
    ],
  },
  hand: {
    on: [{ damage: '3d6', from: 'A giant’s hand' }],
    text: ['The hand catches you a glancing blow that sends you halfway down the Spire, bouncing off scaffolding. But it doesn’t catch you. Above, the cloud closes, and a voice like thunder says “BOTHER.”'],
    choices: [{ text: 'Climb the rest of the way down', to: 'down' }],
  },
  down: {
    end: 'victory',
    on: [
      { if: { flag: 'longshanksFree' }, gold: 500, uncapped: true, msg: 'Lord Shortshanks pays 500GP, and doesn’t let his brother forget it.' },
      { sell: { item: 'harp', gold: 400, text: 'A music-loving duke buys the golden harp, sight unseen and sound very much heard' } },
    ],
    text: (c) => [
      c.flags.longshanksFree ? 'Lord Longshanks reaches the ground and kisses it, and then demands that the Spire be pulled down, immediately, all of it. It is. He spends the rest of his days in a bungalow.'
        : 'Lord Longshanks stays in the clouds, in his birdcage. The giants stop throwing his furniture, because they’ve run out, and start throwing their own, which is worse.',
      c.flags.sold_harp ? 'The golden harp ends up in a duke’s music room. It sings every night, always about you, and none of it is complimentary.' : '',
      `You come down from the clouds with ${c.flags.homeGold ? `${c.flags.homeGold} gold` : 'nothing but the clothes you stand up in'}.`,
    ].filter(Boolean),
  },
  hound_lit: {
    text: ['Your god scorns you. Instead of darkness, light pours out of your sleeves, and you walk into the fog glowing like a lighthouse. The cloud hound lifts its head, and its tail, and comes to see.'],
    choices: [{ text: 'Fight it', to: 'hound_fight' }],
  },
  climb_descend: {
    on: [{ damage: '6d6', from: 'The fall' }],
    text: ['Your god scorns you. Instead of floating up, you are launched up past the cloud, past the castle and into the thin blue air where the stars show by day, and then you come down again, all the way, onto the scaffolding.'],
    choices: [{ text: 'Climb again', to: 'climb' }],
  },
  giant_humbled: {
    on: [{ flag: 'bought' }, { flag: 'longshanksFree' }],
    text: ['Lord Nimbus shrinks, in his sleep, to a quarter of his size, which is still twenty-two feet. He wakes up, looks down at himself, and then at Lord Longshanks in the birdcage, who is laughing at him. He doesn’t find it funny. He opens the cage with one finger and drops the Lord into your arms. “TAKE HIM,” he says, in a much smaller voice. “AND DON’T TELL ANYONE.”'],
    choices: [{ text: 'Get down and get out', to: 'escape' }],
  },
  giant_emboldened: {
    text: ['Your god scorns you. Instead of shrinking, Lord Nimbus grows to twice his size, in his sleep, and goes through the roof of his own castle. That wakes him.'],
    choices: [{ text: 'Brace yourself', to: 'giant_wakes' }],
  },
  harp_tongues: {
    text: ['Your god scorns you. Instead of falling silent, the golden harp can suddenly speak every language in the world, and does, at the top of its voice, beginning with Cloud Giant: “THIEF!”'],
    choices: [{ text: 'Face the music', to: 'harp_screams' }],
  },
  giant_silent: {
    text: ['Your god scorns you. Instead of Cloud Giant, you can’t make a sound at all. You mime an offer. Lord Nimbus watches with interest, and decides it is a dance, and that he would like to join in.'],
    choices: [{ text: 'Brace yourself', to: 'giant_fight' }],
  },
  escape_descend: {
    on: [{ damage: '6d6', from: 'The fall' }],
    text: ['Your god scorns you. Instead of floating down, you are flung up out of the cloud like a cork, high enough to see the curve of the world, and then you come down the whole three miles at once, onto a haystack, which saves your life and nothing else.'],
    choices: [{ text: 'Get up', to: 'down' }],
  },
  giant_commanded: {
    on: [{ flag: 'longshanksFree' }, { flag: 'bought' }],
    text: ['“Put us down,” you say. Lord Nimbus’s hand stops halfway to you. Then, slowly, as if somebody else were working it, it opens the birdcage with one finger, lifts Lord Longshanks out, and sets him down gently on the floor beside you. Lord Nimbus looks at his hand in astonishment. “HUH,” he says, and sits back down.'],
    choices: [{ text: 'Get down and get out', to: 'escape' }],
  },
};

export const DEATH_TEXT = [
  'You fall three miles from the clouds. It takes a long time, and you have plenty of time to think about it. Lord Longshanks, watching from his birdcage, measures how far.',
  'Your adventure ends here.',
];
