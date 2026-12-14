# Writing sections

Each section in `src/adventure/death-and-taxes.js` is keyed by a name:

```js
library: {
  dark: true,                                   // uses up light on entry (or dark: 'crypt': all the
                                                //   sections of one dark place share a name, and one light does them all;
                                                //   litIf: { flag: 'fireLit' } or true for a lit spot inside it)
  text: ['Paragraph one.', 'Paragraph two.'],   // or (c) => [...] to vary with the character
  on: [{ gold: 20 }, { item: 'salve' }],        // effects on entry; add onceOnly: true for loot
  choices: [
    { text: 'Leave', to: 'hall' },
    { text: 'Search the shelves', test: { stat: 'Int', dd: 8, skill: 'analysis' }, pass: 'found', fail: 'mimic' },
    { text: 'Use the key', to: 'vault', if: { item: 'vaultkey' } },     // shown, locked without the key
    { text: 'Stab the book', to: 'ambush', show: { notFlag: 'mimicDead' } }, // listed only when true
  ],
},
```

- **Effects:** `gold` (add `uncapped: true` for payment at the end, which ignores slots),
  `goldPer: ['counter', GP]` (pay for every one of something, with an optional `text`), `item`,
  `lose`, `sell: { item, gold, text }` (removes the item, pays out and sets the flag `sold_<item>`),
  `add: ['counter', n]`, `damage` (dice), `heal` (dice), `flag`, `unflag`, `msg`, `lightCharges`.
  Each can have its own `if`.
- **Pay is written at full rates.** An over-qualified scumbag loses part of their profit when they
  reach a `victory` ending (see ADAPTATION.md), after the ending's `on` effects and before its
  text, so `c.flags.homeGold` in ending text is already the reduced figure. Don't promise a total
  anywhere else.
- **Interruptions:** `redirect: [{ if, to }]` on a section sends the player somewhere else on entry,
  for events like a giant coming home when the `noise` counter reaches 3.
- **Conditions** (`if`, `show`): `item`, `anyItem`, `notItem`, `flag`, `notFlag`, `gold`, `atLeast: ['counter', n]`,
  `below: ['counter', n]`, `level`,
  `magic`, `alignment`, `skill`, `spell`, `light`, `fire`, `feature`, `ranged`, `any`, `none`.
- **Tests:** `stat`, `dd`, `skill` (one skill or a list: any of them makes the test skilled),
  `profs` (professions that justify it, per the rulebook's "anything that can be justified based on
  your profession") with an optional `why` shown to the player, `save: true` for saving throws, `knowledge: true` for things
  a Canny scumbag just knows, and `mods: [{ if, dd }]` or `[{ if, auto: true, text }]`.
- **Critical results:** every `test` choice needs `crit` and `critFail`, each `{ text, effects, to }`.
  `text` is one or two sentences, shown under the roll before the player carries on; `effects` are
  applied there and then; `to` (rare) sends the player somewhere other than `pass` or `fail`. The
  text must lead into the section that follows, so read the `pass` (or `fail`) section first and
  don't contradict it. Keep the effects small: a few gold, a d4 or d6 of HP, a step on the
  adventure's counter. Avoid extra damage where the `fail` section already deals some. The check
  rejects a test without both.
- **Spells and turning:** `{ cast: 'bless', pass, fail, critFail }`, `{ turn: { dd }, pass, chaos, fail }`.
  Every divine cast needs a `critFail` section: the god casts the opposite spell (`SPELLS[id].opp`)
  at the same target, and the section should say what that does. The check rejects divine casts
  without one. Cast choices are hidden from scumbags who don't know the spell, so a section must
  never rely on a cast as its only way out. Offer spells up to the top level of the adventure's band.
- **Fights:** `fight: { monsters: [{ name, lvl, range, feats, hp, dmg, note }], win, key, flee: { to, label },
  surprise, distance, cornered, unless, unlucky, outdoors (Lightning storm works; Descend flings things into the sky), ceiling: 'high' (indoors, but too lofty for Descend to slam anything into the ceiling), special: [{ label, text, if, flag | repeat, test, dmg, win }] }`. Monsters can have `ap` (armour points, soaked before HP) and `onHit: { stat, dd, label, text, effect:
  'prone' | 'gold' | 'damage', amount, flag, curse }` (`flag` is set when the save fails, as with Neville's curse; with `curse: true`, Dogmatic scumbags are spared it). Wounds from a fight you ran from are kept per section, or per `key` if two
  sections fight the same monster (a later fight's lower `hp` still caps it). Names: the fight text calls a monster "the Filthy footman", or "the baby" for a name
  starting "The". Names with a second capitalised word or a possessive ("Lord Mudlark", "Sid’s heavy")
  get no article; set `proper: true` for one-word names ("Rex") and `plural: true` for plurals
  ("Animated legs"). Items can set `ref` the same way ("Ezra Tock’s winding key"). Monster features: `brute`, `contract`, `exposed` (crits when
  engaged), `noEngaged` (pikes), `burst` (explodes when slain), `topple`, `coward`, `unluckyAura`,
  `critWide`,
  `tiny`, `handgun`, `dealD6`, `takeD6`, `approval`, `relentless`, `magicImmune`, `undead`,
  `vomit`, `invisible` (attacks use a d20 until something reveals it: pocket sand, or a special with
  `reveal: true`), `ghostly` (ignores non-magical damage unless it's holy, or the scumbag has the
  `blessedWeapon` flag), `breath`, `flies`; plus `regen` and `regenStop` (a flag that stops it).
  Specials can also `stun: n` the monsters.
- **Endings:** `end: 'death' | 'quit' | 'victory'`.

Run `npm run check` after editing. It also rejects any item, spell, profession, skill or feature
name it doesn't recognise.

## Voice

British spelling, second person, deadpan. Short sentences are good; clipped ones aren't. The
rulebook is terse because it had to fit in a 20-page A5 booklet, and the gamebook has room, so:

- **Clarity first.** The reader should always know who is doing what, where they are, and what a
  choice will actually do. If a joke depends on the reader filling in a missing step, put the step in.
- **Choices say what you do.** "Smoke them out" is a mood; "Light a fire of damp windfalls, and
  smoke them out" is an action.
- **Dialogue is spoken.** Use contractions and natural rhythm. Characters can be terse when that
  is who they are (a bouncer, a monk), but not because the narrator ran out of room.
- **One joke at a time.** Let a punchline land before the next one starts.

## Items

Before you finish a scene, go through the equipment list and ask of each item: would a player
holding this expect it to help here? If so, give it a choice. A rope in front of a gorge, a pole
in front of a mousetrap, rations in front of a hungry animal, a mirror in front of a vampire, glue
in front of anything that wobbles. Items can be a choice of their own (`if: { item }`) or make a
test easier (`mods`). The cheaper the item, the more it should be rewarded for being remembered.

Let the right tool beat the nearly-right one, so that no item is simply a worse copy of another.
Mods apply in order and the last match wins, so list the weaker tool first:

- **Climbing up:** climbing gear lowers the die two steps, a rope one (a rope needs something to
  hang from). Spikes count as gear. Climbing *down*, a rope is as good as gear. A rope doesn't
  help you climb a rope, and nothing helps on a staircase.
- **Digging soft ground:** a shovel lowers the die two steps; a mining pick will do, at the base
  die. A pick earns its keep on stone, doors and anything that needs levering.
- Rarely carried items (tent, padlock, rat, holy water, shovel) deserve a choice wherever they
  would plainly help: canvas over something invisible, a padlock on a door you want shut behind
  you, a rat where somebody can't scream, holy water where the dead are, a shovel where earth is
  in the way.
`node tools/affordances.mjs` lists what each adventure uses and never uses.

## Consistency

A section can be reached by many routes, and visited more than once. Before you finish one, ask
what the player might already have done: killed, befriended, robbed or fled from whoever is in it;
taken what's described as lying there; put out the fire it mentions. Use flags and text functions
so the text matches (`text: (c, visits) => ...`: `visits` is 1 on the first visit). Somebody you
ran away from should remember you; something you took shouldn't still be on the shelf.

What happened in earlier adventures is kept too: when a scumbag finishes an adventure, its flags
are saved in `c.past[adventureId]`. Use `pastFlag(c, id, flag)` in text, or the `past` and
`notPast` conditions, when a character or place comes back (Lord Grimsby, the counting house).
The `did` condition (`show: { did: 'detention' }`) checks that an adventure was played at all.
Adventures unlock a level band at a time, so only Death and Taxes (band 1) is certain to have been
played before any other; anything else might have been skipped. Use `didAdventure(c, id)` to tell
the difference between "skipped it" and "played it before memory was recorded", and always write
a version of the text for a scumbag who's never been there.

`node tools/states.mjs <id>` plays an adventure many times and lists, for every section, the
flags that are always or only sometimes set on arrival: read each section against the
"sometimes" list.

### Snoad

Snoad is a hedge-wizard: warts, beard, very nervous, says his spells too many times. He is the
open cause of Legging It and Going Bananas, and the quiet cause of a few other messes: a pencilled
note on Neville's race card, Mother's sleeping charm, the chalked SERVICED. S. in the clock room,
a hat in the blob, a receipt in the Bursar's office, Ned's cabbages, a mention in Detention.
Keep these hints rare, short and deniable. Never let anyone in a story join the dots, and never
bend a plot to fit him. Every section with a hint sets the `snoadClue` flag. A scumbag with the
flag in six adventures gets the secret finale, Hedge Fund (`META.unlock` in `hedge-fund.js`), whose
opening lists the clues they found. A new hint means a new line in its `CLUES` list.

## Skills

Give every test all the skills that could plausibly cover it, and list any professions that could
justify it even without a listed skill. Ask: would a host at the table let this character roll twice?

Activities that come up again and again are justified the same way everywhere. Tag the test with
its kinds in `as` instead of listing professions by hand (`src/engine/kinds.js`):

- `climb`: woodcutters. Any climb up or down a wall, tree, rope, chimney, scaffold, giant furniture
  or steps too tall to walk up. Ordinary stairs aren't a climb. Climbing gear or a rope usually
  lowers the difficulty die as well (see Items); a skilled climber with gear gets both.
- `lasso`: hunters. Throwing a rope round something.
- `stalk`: hunters. Getting past or hiding from an animal, beast or giant that would notice you.
- `forgery`: envoys. Faking a document or a signature.
- `crowd`: clerics, missionaries and envoys. Talking round a crowd or a mob.

The check insists that any choice mentioning climbing or lassoing says whether it is one (`as: []`
if it isn't, as when you climb up to pick a lock and the lock is the test). A profession justified
by one test alone, like a cutpurse haggling over stolen goods, still goes in that test's `profs`.

## Monsters

The rulebook's bestiary is a set of examples. Use them where they fit, but invent monsters for the
story in the same style: a level, a range, and one or two features that are short, specific and a
bit silly (Sir Reginald Overdraft, the inkwell imp and the ghost of Usurer Vane in this book).
Prefer features that change how you play the fight, or offer a way round it, over bigger numbers.

## Adventures

Each adventure is a module in `src/adventure/` exporting `META` (`id`, `title`, `levels`, `blurb`,
`final`: the key of the main victory section, which gets the last number; `tier`: its level band,
1 to 10), `SECTIONS` and `DEATH_TEXT`. Register it in `src/adventure/index.js`. Band 1 is always
open; finishing any adventure in a band reveals every adventure in the next. A scumbag can't
repeat an adventure they've finished. Every adventure needs a way to give up and go home. Significant loot that is sold at the end can
take several slots (`slots` in `SIGNIFICANT`), which makes carrying it a decision.

When you add an adventure, add a line for it to `LINES` in `src/adventure/career.js`: what the
scumbag did there, from the flags it ended with. It goes in their write-up when they retire.
