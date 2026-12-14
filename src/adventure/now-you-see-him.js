// NOW YOU SEE HIM — catch a champion blink dog before the judging. For a level 2–3 scumbag.
// The `time` counter moves on as you search; at 4 the judging starts without him.

export const META = {
  tier: 3, id: 'now-you-see-him', title: 'Now You See Him', levels: '2–3', final: 'show',
  blurb: 'Sir Biscuit, the Duke of Waggleton’s blink dog, is the favourite for Best in Show. This morning he blinked out of his basket and hasn’t blinked back. He is somewhere in Waggleton, appearing and vanishing every few seconds. The judging is at four o’clock. The Duke will pay 200 gold to have him on the table in time.',
};

const TICK = { add: ['time', 1] };
const LATE = { atLeast: ['time', 4] };
// Dogs you killed before running away stay dead (the fight remembers its wounds).
const deadDogs = (c) => ((c.flags.wounds || {}).dogs_fight || []).filter((w) => w && w.hp <= 0).length;
const blinkdog = { name: 'Grudge blink dog', lvl: 2, hp: 5, range: 'engaged', feats: ['tiny'], note: 'Blinks about the place (+2 to tests when being attacked); small; very rude' };
const HOUR = (c) => ['It is noon.', 'It is one o’clock.', 'It is two o’clock.', 'It is three o’clock. One hour until the judging.', 'It is four o’clock. The judging has started.'][Math.min(4, c.flags.time || 0)];

export const SECTIONS = {
  start: {
    text: [
      'The Duke of Waggleton meets you in the show tent, among rows of empty dog tables and one very empty basket. “Sir Biscuit,” he says, and shows you a portrait: a small white dog with one brown ear and an expression of enormous self-regard. “A blink dog. He steps from here to there without going in between. He has never done it without permission before. Somebody has upset him.”',
      'He glares across the tent at a hard-faced woman with a pack of yapping grey dogs: Mrs Grudge, breeder, who has come second to Sir Biscuit three years running. “Two hundred gold,” says the Duke, “if he is on that table at four o’clock.”',
    ],
    choices: [{ text: 'Go into Waggleton to look for him', to: 'square' }],
  },
  square: {
    redirect: [{ if: LATE, to: 'too_late' }],
    text: (c) => [
      'Waggleton’s market square is busy with show day. Every so often somebody shrieks, and points, at a small white dog that is there and then isn’t.',
      HOUR(c),
      c.flags.knowsHabits ? 'You know he likes sausages, bells and somewhere high to sulk.' : '',
    ].filter(Boolean),
    choices: [
      { text: 'Ask around for sightings', test: { stat: 'Cha', dd: 6, skill: ['social'] },
        crit: { text: 'You ask the right person first time: a small girl selling ribbons, who has been keeping a list. She charges you a penny for it, and then gives you the penny back.' },
        critFail: { text: 'You ask around for sightings of a small white dog, and are directed to four different small white dogs, all the wrong ones, and one cat.' },
        pass: 'sightings', fail: 'no_sightings', effects: [TICK], show: { notFlag: 'knowsHabits' } },
      { text: 'Try the butcher’s', to: 'butcher', effects: [TICK], show: { notFlag: 'butcherDone' } },
      { text: 'Climb the church tower', to: 'tower', effects: [TICK], show: { notFlag: 'towerDone' } },
      { text: 'Pay a visit to Mrs Grudge’s caravan', to: 'grudge', effects: [TICK], show: { notFlag: 'grudgeDone' } },
      { text: 'Blow Mrs Grudge’s dog whistle', to: 'whistled', show: { flag: 'dogWhistle' } },
      { text: 'Give up and go back to the show', to: 'show' },
    ],
  },
  too_late: {
    text: ['The church clock strikes four. Across the square, in the show tent, a bell rings for the judging. Sir Biscuit is still out there somewhere.'],
    choices: [{ text: 'Go back to the show', to: 'show' }],
  },
  sightings: {
    on: [{ flag: 'knowsHabits' }],
    text: ['Everybody has seen him. The butcher saw him three times, each time nearer the sausages. The verger saw him on the church roof, sulking. A small boy says he blinked out the moment Mrs Grudge’s dogs started barking, and that one of them had a whistle on its collar. “A dog whistle,” says the boy. “Blink dogs hate it. Makes them jump.”'],
    choices: [{ text: 'Back to the square', to: 'square' }],
  },
  no_sightings: {
    text: ['Everybody has seen him, and everybody saw him somewhere different, and the more people you ask, the more places he’s been. You learn nothing, except that he gets about.'],
    choices: [{ text: 'Back to the square', to: 'square' }],
  },
  butcher: {
    text: ['In the butcher’s window, sausages hang in loops. As you watch, a link of them vanishes, and a white dog with one brown ear appears on the counter, with a sausage in his mouth, and vanishes again. The butcher throws a cleaver at the space where he was.'],
    choices: [
      { text: 'Lay a trail of sausages to a corner and wait', test: { stat: 'Wis', dd: 6, skill: ['survival'], profs: ['Hunter'], why: 'you know how to bait a trap' },
        crit: { text: 'Sir Biscuit follows the trail of sausages so eagerly that he forgets to blink, and sits down in front of you, and asks for more.' },
        critFail: { text: 'You lay a trail of sausages to a corner. Six dogs, two children and the vicar follow it.', effects: [{ gold: -2, msg: 'The butcher wants paying for the rest of the string.', kind: 'bad' }] },
        pass: 'caught', fail: 'butcher_miss', if: { gold: 2 }, effects: [{ gold: -2 }] },
      { text: 'Hold out your rations and keep very still', to: 'caught', if: { item: 'rations' }, effects: [{ lose: 'rations' }] },
      { text: 'Cast Abundance and conjure a heap of sausages at your feet', cast: 'abundance', pass: 'caught', fail: 'butcher_miss', critFail: 'butcher_locusts' },
      { text: 'Drop your bucket over him the next time he lands on the counter', test: { stat: 'Dex', dd: 8, skill: ['athletics', 'skulduggery'] },
        crit: { text: 'You drop the bucket over him, and he blinks out, and blinks back in still inside it, because he can’t see where to go. You hear a small, hollow growl.' },
        critFail: { text: 'You bring the bucket down on the counter, hard, a second after he’s gone. The butcher’s hand was still there.', effects: [{ gold: -5, msg: 'The butcher wants something for his thumb.', kind: 'bad' }] },
        pass: 'caught', fail: 'butcher_miss', if: { item: 'bucket' } },
      { text: 'Back to the square', to: 'square' },
    ],
  },
  butcher_miss: {
    on: [{ flag: 'butcherDone' }],
    text: ['Sir Biscuit appears, takes the bait, looks at you with great contempt, and blinks away with it. He won’t fall for that again.'],
    choices: [{ text: 'Back to the square', to: 'square' }],
  },
  tower: {
    text: ['At the top of the church tower, among the bells, the wind whistles. On the parapet sits a small white dog with one brown ear, looking out over the town as if he owned it. He sees you. He blinks onto the next parapet. He blinks onto the bell.'],
    choices: [
      { text: 'Ring the bell, so he jumps into your arms', test: { stat: 'Dex', dd: 6, skill: ['athletics'] },
        crit: { text: 'You ring the bell, and he jumps into your arms, and the whole town, hearing the bell, comes out to see the wedding.' },
        critFail: { text: 'You haul on the bell rope, and the rope hauls you, up through the hole in the ceiling, and drops you again.', effects: [{ add: ['time', 1], msg: 'That takes up an hour you didn’t have.', kind: 'bad' }] },
        pass: 'caught', fail: 'bell_miss' },
      { text: 'Cast Ward on the bell rope, so it rings when he lands', cast: 'ward', pass: 'caught', fail: 'bell_miss' },
      { text: 'Cast Step, and appear on the bell beam right beside him', cast: 'step', pass: 'caught', fail: 'bell_miss' },
      { text: 'Cast Wipe on him, so he forgets whatever frightened him', cast: 'wipe', pass: 'biscuit_wiped', fail: 'bell_miss', critFail: 'biscuit_confesses' },
      { text: 'Talk him down, the way you’d talk to a sulking child', test: { stat: 'Cha', dd: 8, skill: ['social'], profs: ['Bodyguard', 'Cleric'], why: 'you’re good with difficult people' },
        crit: { text: 'You talk to him so sympathetically about Mrs Grudge, and the whistle, and how nobody understands him, that he climbs into your arms and sighs.' },
        critFail: { text: 'You tell him, the way you would a sulking child, that you will count to three. He knows that nobody ever gets to three.' },
        pass: 'caught', fail: 'bell_miss' },
      { text: 'Back down to the square', to: 'square' },
    ],
  },
  bell_miss: {
    on: [{ flag: 'towerDone' }, { damage: 'd4', from: 'The bell' }],
    text: ['The bell swings, Sir Biscuit blinks, and you take the full weight of the bell in the side of the head, which rings it rather well. When your ears stop, he’s gone.'],
    choices: [{ text: 'Back down to the square', to: 'square' }],
  },
  grudge: {
    text: (c) => [
      deadDogs(c)
        ? 'Mrs Grudge’s caravan stands behind the show tent, painted with rosettes for second place. Three grey blink dogs lie under it. The fourth lies in the grass where you left it. Mrs Grudge sits on the step, not knitting.'
        : 'Mrs Grudge’s caravan stands behind the show tent, painted with rosettes for second place. Four grey blink dogs lie under it. Mrs Grudge sits on the step, knitting, and smiles at you with very few teeth.',
      c.flags.knowsHabits ? 'One of the grey dogs wears a silver whistle on its collar.' : '',
      deadDogs(c) ? '“You,” she says. “Come back to finish the job?”' : '“Looking for something?” she says. “Shame if the favourite missed the judging. Shame for him. I’d pay two hundred and fifty to make sure he does.”',
    ].filter(Boolean),
    choices: [
      { text: 'Take her money, and stop looking', to: 'grudge_deal' },
      { text: 'Steal the whistle off the dog’s collar', test: { stat: 'Dex', dd: 8, skill: ['skulduggery'] },
        crit: { text: 'You steal the whistle, and Mrs Grudge’s purse, and a ball of her wool, which you don’t want, but your hands were on a roll.', effects: [{ gold: 10 }] },
        critFail: { text: 'You reach for the whistle on the dog’s collar. The dog is no longer there. Your hand is now on Mrs Grudge’s knee.' },
        pass: 'whistle', fail: 'dogs_fight', show: { flag: 'knowsHabits' } },
      { text: 'Accuse her of scaring Sir Biscuit off', test: { stat: 'Cha', dd: 8, skill: ['social', 'lying'] },
        crit: { text: 'You accuse her so sharply that she drops a stitch, and then the whole sock, which unravels, which feels like a confession.' },
        critFail: { text: 'You accuse her of scaring Sir Biscuit off. She smiles, and asks who Sir Biscuit is, and how you would describe him, slowly, to the constable.' },
        pass: 'grudge_cracks', fail: 'dogs_fight' },
      { text: 'Cast Confession on Mrs Grudge', cast: 'confession', pass: 'grudge_confesses', fail: 'dogs_fight', critFail: 'grudge_wiped' },
      { text: 'Back to the square', to: 'square' },
    ],
  },
  grudge_deal: {
    on: [{ flag: 'grudgeDeal' }, { flag: 'grudgeDone' }],
    text: (c) => [deadDogs(c)
      ? 'Mrs Grudge looks at the dog in the grass, and then at you, for a long time. Then she counts out a hundred anyway, and promises the rest after the judging. “Business is business,” she says. “Have a cup of tea.”'
      : 'Mrs Grudge counts out a hundred now and promises the rest after the judging. “No hurry,” she says. “Have a cup of tea. Have several.”'],
    choices: [{ text: 'Go back to the show at four', to: 'show' }],
  },
  grudge_cracks: {
    on: [{ flag: 'grudgeDone' }, { flag: 'knowsHabits' }],
    text: ['Mrs Grudge’s needles stop. “All right,” she says. “I blew a dog whistle at him. Just once. They hate it. He went off like a firework.” She takes the whistle off the grey dog’s collar and throws it at you. “Blow it near him and he’ll jump straight to whoever’s holding it. That’s how they’re trained. Not that it matters now.”'],
    choices: [{ text: 'Take the whistle', to: 'whistle' }],
  },
  whistle: {
    on: [{ flag: 'dogWhistle' }, { flag: 'grudgeDone' }],
    text: ['A small silver whistle, too high to hear. Blink dogs come to it, the way other dogs come to their name.'],
    choices: [{ text: 'Go into the square and blow it', to: 'square' }],
  },
  dogs_fight: {
    text: (c) => [deadDogs(c)
      ? 'Mrs Grudge says a word, and the grey dog you left alive comes out from under the caravan, appearing at your ankles before it has finished running. The last two stay where they are, to watch.'
      : 'Mrs Grudge says a word, and two of her grey blink dogs come out from under the caravan, appearing at your ankles before they’ve finished running. The other two stay where they are, to watch.'],
    fight: { outdoors: true,
      monsters: [blinkdog, blinkdog],
      win: 'dogs_down', flee: { to: 'square', label: 'Run back to the square' },
      special: [{ label: 'Throw them your rations', if: { item: 'rations' }, flag: 'dogsFed', text: 'They fall on the food, and forget you exist.', win: true }],
    },
  },
  dogs_down: {
    on: [{ flag: 'grudgeDone' }, { if: { notFlag: 'dogsFed' }, flag: 'dogsDown' }],
    text: (c) => [c.flags.dogsDown
      ? 'The two grey dogs lie still in the grass. The other two blink away under the caravan and stay there. Mrs Grudge puts down her knitting and stares at them, and says nothing at all. One of the dead dogs still has the whistle on its collar.'
      : 'The grey dogs finish your rations, and blink away under the caravan to sleep it off. Mrs Grudge picks up her knitting again, furious. The dog with the whistle on its collar has dozed off at your feet.'],
    choices: [{ text: 'Take the whistle', to: 'whistle' }],
  },
  whistled: {
    text: ['You stand in the middle of the square and blow. Nothing seems to happen. Then there’s a pop of air, and a small white dog with one brown ear is sitting at your feet, looking up at you with enormous reproach.'],
    choices: [{ text: 'Pick him up', to: 'caught' }],
  },
  caught: {
    on: [{ flag: 'biscuit' }],
    text: ['You have Sir Biscuit. He weighs almost nothing, smells of sausages and has decided, for now, to allow it.'],
    choices: [
      { text: 'Put him on a lead for the walk, so he can’t blink off', to: 'ring', if: { anyItem: ['rope', 'chain'] }, effects: [{ flag: 'leashed' }] },
      { text: 'Carry him back to the show', test: { stat: 'Dex', dd: 6, skill: ['athletics'] },
        crit: { text: 'You carry him back so gently that he falls asleep in your arms, and snores, and stops blinking altogether.' },
        critFail: { text: 'You carry him back across the square, and pass a cat. That’s all it takes.', effects: [{ add: ['time', 1], msg: 'That takes up an hour you didn’t have.', kind: 'bad' }] },
        pass: 'ring', fail: 'escaped' },
    ],
  },
  escaped: {
    on: [{ unflag: 'biscuit' }, TICK],
    text: ['Halfway across the square, Sir Biscuit wriggles, blinks, and is on the other side of the market, cocking his leg on a pie stall. You have to start again.'],
    choices: [{ text: 'Back to the square', to: 'square' }],
  },
  ring: {
    redirect: [{ if: LATE, to: 'show' }],
    text: (c) => [
      `You get Sir Biscuit to the show tent at ten to four and put him on his table. The Duke nearly weeps.${c.flags.leashed ? ' You take the lead off, because the rules say so.' : ''}`,
      'The judge is a retired colonel with a monocle. He works his way down the tables: teeth, ears, coat. Then, for the blink dogs, the Blink: each dog must step from its table to the judge’s glove and back again, on command, and stay where it’s put.',
      c.flags.dogsDown ? 'Mrs Grudge isn’t showing today. She sits at the ringside in black, with a hatbox on her knee.' : 'Across the ring, Mrs Grudge stands by her grey dogs, with a hatbox at her feet.',
      `As the colonel reaches Sir Biscuit, Mrs Grudge lifts the lid of the hatbox. Inside is a large ginger cat. The cat looks at Sir Biscuit. Sir Biscuit looks at the cat, and you can see him working out where to go.`,
    ],
    choices: [
      { text: 'Let your rat loose under the judge’s table', if: { item: 'rat' }, effects: [{ lose: 'rat' }], to: 'cat_rat' },
      { text: 'Clap your bucket over the hatbox', if: { item: 'bucket' }, test: { stat: 'Dex', dd: 6, skill: ['athletics'] },
        crit: { text: 'You clap the bucket over the hatbox so neatly that the cat, inside it, doesn’t even notice it has been put away.' },
        critFail: { text: 'You clap your bucket over the hatbox, a second after the cat has left it.' },
        pass: 'cat_bucketed', fail: 'ring_bolt' },
      { text: 'Give him something better to look at: your rations', if: { item: 'rations' }, effects: [{ lose: 'rations' }], to: 'cat_rations' },
      { text: 'Step between him and the cat, and keep his eyes on you', test: { stat: 'Cha', dd: 8, skill: ['social'], profs: ['Hunter', 'Woodcutter'], why: 'you know animals', mods: [{ if: { flag: 'knowsHabits' }, dd: 6 }] },
        crit: { text: 'You hold his eye so steadily that he forgets the cat entirely, and does the Blink for you, not the judge, which the judge decides to allow.' },
        critFail: { text: 'You step between Sir Biscuit and the cat. He looks round you. Then he looks through you, which is worse.' },
        pass: 'cat_ignored', fail: 'ring_bolt' },
      { text: 'Throw your voice into the hatbox: a deep, terrible bark', cast: 'voice', pass: 'cat_voiced', fail: 'ring_bolt' },
      { text: 'Cast Trip on the cat as it jumps', cast: 'trip', pass: 'cat_tripped', fail: 'ring_bolt' },
    ],
  },
  cat_rat: {
    on: [{ flag: 'bestInShow' }],
    text: ['Your rat goes under the judge’s table like a shot. The cat goes after it. They leave the tent together, through the side, taking a tent peg with them. Sir Biscuit watches them go with approval, then steps into the colonel’s glove and back again, as neat as a coin trick.'],
    choices: [{ text: 'Wait for the result', to: 'show' }],
  },
  cat_bucketed: {
    on: [{ flag: 'bestInShow' }],
    text: ['The bucket rings like a bell, and then rocks, and then growls. Sir Biscuit looks at it, decides it is no longer his problem, and steps into the colonel’s glove and back again, as neat as a coin trick. Mrs Grudge sits down.'],
    choices: [{ text: 'Wait for the result', to: 'show' }],
  },
  cat_rations: {
    on: [{ flag: 'bestInShow' }],
    text: ['You hold up your rations behind the colonel’s glove. Sir Biscuit forgets there has ever been a cat. He steps into the glove, finds no food in it, steps back to his table, and glares at you until you pay up.'],
    choices: [{ text: 'Wait for the result', to: 'show' }],
  },
  cat_ignored: {
    on: [{ flag: 'bestInShow' }],
    text: ['You don’t look at the cat, so Sir Biscuit doesn’t either. On the colonel’s command he steps into his glove and back again, as neat as a coin trick, and sits down with his back to the hatbox.'],
    choices: [{ text: 'Wait for the result', to: 'show' }],
  },
  cat_voiced: {
    on: [{ flag: 'bestInShow' }],
    text: ['The hatbox barks, deep and terrible, like a mastiff in a cellar. The cat leaves it, and the tent, and possibly Waggleton. Sir Biscuit, deeply satisfied, steps into the colonel’s glove and back again, as neat as a coin trick.'],
    choices: [{ text: 'Wait for the result', to: 'show' }],
  },
  cat_tripped: {
    on: [{ flag: 'bestInShow' }],
    text: ['The cat jumps, and lands flat on its face in the sawdust, with all four legs out, like a hearthrug. Sir Biscuit looks at it with deep contempt, and steps into the colonel’s glove and back again, as neat as a coin trick.'],
    choices: [{ text: 'Wait for the result', to: 'show' }],
  },
  ring_bolt: {
    text: ['The cat comes out of the hatbox, and Sir Biscuit is gone. The colonel looks at the empty table, and at the Duke, and starts to write. Somewhere overhead, on top of the tent, something small and white is barking.'],
    choices: [
      { text: 'Blow Mrs Grudge’s dog whistle', to: 'ring_back', show: { flag: 'dogWhistle' } },
      { text: 'Shin up the tent pole after him', test: { stat: 'Dex', dd: 10, skill: ['athletics'], mods: [{ if: { item: 'climbing' }, dd: 6 }] },
        crit: { text: 'You go up the tent pole like a sailor up a mast, and come down again with Sir Biscuit under one arm, to a round of applause.' },
        critFail: { text: 'You shin up the tent pole. The tent comes down to meet you.' },
        pass: 'ring_back', fail: 'ring_lost' },
      { text: 'Let him go', to: 'ring_lost' },
    ],
  },
  ring_back: {
    on: [{ flag: 'bestInShow' }],
    text: ['There is a pop of air, and Sir Biscuit lands in the colonel’s glove, exactly as the rules require, and steps back to his table. The colonel, who was writing at the time, missed the part with the cat, and puts down “Excellent recall”.'],
    choices: [{ text: 'Wait for the result', to: 'show' }],
  },
  ring_lost: {
    text: ['Sir Biscuit stays on top of the tent, barking at the cat, which sits in the sawdust washing itself. The colonel finishes writing, and moves on to the next table.'],
    choices: [{ text: 'Wait for the result', to: 'show' }],
  },
  show: {
    end: 'victory',
    on: [
      { if: { flag: 'bestInShow' }, gold: 200, uncapped: true, msg: 'The Duke pays 200GP, and a rosette, which he takes back.' },
      { if: { flag: 'biscuit', below: ['time', 4], notFlag: 'bestInShow' }, gold: 100, uncapped: true, msg: 'The Duke pays 100GP. “He was on the table at four,” he says. “I’ll give you that. He was also off it.”' },
      { if: { flag: 'grudgeDeal' }, gold: 100, uncapped: true, msg: 'Mrs Grudge’s first hundred.' },
      { if: { flag: 'grudgeDeal', notFlag: 'bestInShow' }, gold: 150, uncapped: true, msg: 'Mrs Grudge pays the rest: 150GP.' },
    ],
    text: (c) => [
      c.flags.biscuit && (c.flags.time || 0) < 4
        ? (c.flags.bestInShow
          ? 'Sir Biscuit wins Best in Show. He sits on his table with his rosette, perfectly still, for the first time all day, and looks at the rest of the tent as if it owed him money.' + (c.flags.grudgeDeal ? ' Mrs Grudge’s face is worth more than the money she won’t be paying you.' : '')
          : (c.flags.dogsDown ? 'Best in Show goes to a sausage dog from Lower Waggleton.' : 'Best in Show goes to Mrs Grudge’s grey dogs.') + ' Sir Biscuit watches the prize-giving from the top of the tent pole.')
        : c.flags.biscuit ? (c.flags.dogsDown ? 'You bring Sir Biscuit in after the judging. Best in Show has gone to a sausage dog from Lower Waggleton. Mrs Grudge didn’t enter.' : 'You bring Sir Biscuit in after the judging. Mrs Grudge’s dogs have won.') + ' The Duke takes his dog without a word, and doesn’t pay you either.' + (c.flags.grudgeDeal ? ' Mrs Grudge does, grinning.' : '')
          : c.flags.grudgeDeal ? 'Mrs Grudge’s grey dogs take Best in Show. She pays you the rest of her money, grinning. Out in the square, a small white dog blinks onto the church roof and stays there, offended, for a week.'
            : c.flags.dogsDown ? 'Best in Show goes to a sausage dog from Lower Waggleton. Mrs Grudge doesn’t enter. She sits on her caravan step with her two remaining dogs, and doesn’t knit. Sir Biscuit turns up at the Duke’s house two days later, sleeps for a week, and never forgives anybody.'
              : 'Mrs Grudge’s grey dogs take Best in Show. Sir Biscuit turns up at the Duke’s house two days later, sleeps for a week, and never forgives anybody.',
      `You leave Waggleton with ${c.flags.homeGold ? `${c.flags.homeGold} gold` : 'nothing but the clothes you stand up in'}.`,
    ],
  },
  butcher_locusts: {
    on: [{ flag: 'butcherDone' }],
    text: ['Your god scorns you. Instead of sausages, a swarm of locusts pours out of your sleeves and eats every sausage in the butcher’s window. The butcher chases you out with a cleaver. Sir Biscuit watches from the roof opposite, licking his lips.'],
    choices: [{ text: 'Back to the square', to: 'square' }],
  },
  biscuit_wiped: {
    text: ['Sir Biscuit blinks, and forgets the last day: the whistle, the fright, the running away. He looks round the bell chamber, puzzled, as if wondering how he got up there, then sees you and trots over to have his ears scratched.'],
    choices: [{ text: 'Pick him up', to: 'caught' }],
  },
  biscuit_confesses: {
    on: [{ flag: 'towerDone' }],
    text: ['Your god scorns you. Instead of forgetting, Sir Biscuit relives his most recent sins in front of you: a cushion, a sausage, a postman. He is not sorry about any of them. When it’s over, he looks at you, insulted that you watched, and blinks away.'],
    choices: [{ text: 'Back down to the square', to: 'square' }],
  },
  grudge_confesses: {
    on: [{ flag: 'grudgeDone' }, { flag: 'knowsHabits' }],
    text: ['Mrs Grudge’s needles stop. She relives her most recent sins, and you watch them with her: Mrs Grudge, at dawn, creeping up to the show tent with a silver dog whistle, and blowing it in Sir Biscuit’s ear. When it’s over she is quite pale. She takes the whistle off the grey dog’s collar and gives it to you without a word.'],
    choices: [{ text: 'Take the whistle', to: 'whistle' }],
  },
  grudge_wiped: {
    text: ['Your god scorns you, and wipes the last twenty-four hours from Mrs Grudge’s mind, along with any guilt. She looks up at you, cheerful and untroubled. “Can I help you, dear?” she says, and goes on knitting.'],
    choices: [{ text: 'Back to the square', to: 'square' }],
  },
};

export const DEATH_TEXT = [
  'You die in Waggleton on show day. A dog sniffs you on its way to Best in Show.',
  'Your adventure ends here.',
];
