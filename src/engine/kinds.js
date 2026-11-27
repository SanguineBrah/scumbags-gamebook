// Kinds of test that a profession justifies even without a listed skill, per the rulebook's
// "anything that can be justified to the host based on your profession". A test lists its kinds
// in `as`, so every climb (say) treats a woodcutter the same way. Professions that a single test
// justifies for its own reasons still go in that test's `profs`.
export const TEST_KINDS = {
  climb: { profs: ['Woodcutter'], why: 'woodcutters climb for a living' },
  lasso: { profs: ['Hunter'], why: 'you’ve roped animals before' },
  stalk: { profs: ['Hunter'], why: 'a hunter knows how to stay out of sight' },
  forgery: { profs: ['Envoy'], why: 'you know your way round paperwork' },
  crowd: { profs: ['Cleric', 'Missionary', 'Envoy'], why: 'you know how to work a crowd' },
};

/** Why this profession counts as skilled for a test without a listed skill, or null. */
export function professionReason(t, profession) {
  if ((t.profs || []).includes(profession)) return t.why || 'your profession covers it';
  for (const k of [].concat(t.as || [])) if (TEST_KINDS[k] && TEST_KINDS[k].profs.includes(profession)) return TEST_KINDS[k].why;
  return null;
}
