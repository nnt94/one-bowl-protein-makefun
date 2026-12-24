// "One Bowl, Five Minutes: Best High-Protein Snack" — one plain-text recipe
// line, max 180 characters, written to /output/entry.txt.
//
// Field scan (782 titles, 18:06 VN 24/12/2026): tuna 198, yogurt 113,
// egg 93, cottage cheese 63, peanut 59, chili 55+, cheese 54, chicken 31,
// bean 20, rice 20, chickpea 18, cheesecake 15, edamame 12. Potato 0,
// ham 0, mackerel 0, turkey 0, ricotta 0. So the bowl is a loaded baked
// potato — a base nobody in the field used — with ham as the protein hero
// instead of the tuna/yogurt/egg crowd. Greek yogurt appears only as the
// cold crown (sour-cream stand-in), not as the base.
//
// Protein math for the chosen line, kept conservative: a large potato
// ~4g + 100g ham ~18g + a generous burying of cheddar (~40g) ~10g +
// a crown of Greek yogurt (~60g) ~6g = ~38g, claimed as ~36g.
//
// Candidates considered (exact character counts) and why they lost:
//  1. (199) Mackerel-potato with lemon-mustard yogurt and pickles — over
//     the 180 gate as drafted, and canned mackerel is a polarising flavour
//     for a flavour-first judge; ham-and-cheddar craves harder.
//  2. (165) Warm canned lentils, jammy egg, feta, cucumber, lemon, ~28g —
//     canned lentils are not in every home and the protein trails.
//  3. (151) Microwave silken tofu, soy, sesame, peas, chili crisp, ~20g —
//     silken tofu reads specialty and 20g is weak for this brief.
//  4. (157) Whipped ricotta, honey, warm berries, walnuts, ~24g —
//     cheesecake motif already has 15 titles; ricotta is less everyday.
//  5. (141) Frozen shrimp and peas, cucumber, lime, soy, mayo, ~36g —
//     strong protein but frozen shrimp is a specialty/costlier freezer item.
//  6. (160) Black beans and corn, cheddar melt, yogurt, salsa, tortilla
//     chips, ~27g — nacho/bean cluster already present, protein mid.
//  7. (166) Deli turkey and cheese ribbons, pickle, mustard-yogurt,
//     pretzel crumbs, ~30g — all cold, no melt, less craving than a
//     steaming loaded potato.
//  8. (147) Couscous, chickpeas, feta, cucumber, lemon, ~22g — chickpea
//     cluster (18 titles) and the weakest protein of the savoury set.
//  9. (148) Sweet potato with cottage cheese, cinnamon, walnuts, ~26g —
//     cottage cheese is the fourth-crowded base (63 titles).
// 10. (140) Sardines over microwave rice, lemon, capers, cucumber, chili
//     oil, ~32g — sardines polarise, capers read specialty, rice has 20.
// 11. (178) Ham-cheddar potato variant ending "salty, melty, tangy" —
//     same bowl, flatter ending; "loaded-potato bliss" plus cracked
//     pepper gives the chosen line its sensory hook in fewer characters.
//
// Chosen (177/180): hot steaming potato, salty ham, molten cheddar, cold
// tangy yogurt crown, spring onion bite, cracked pepper. Four minutes in
// the microwave plus a 30-second melt is honestly inside five, every
// ingredient is a fridge/pantry staple, and the hot-cold, creamy-melty
// contrast is the craving hook.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const LINE =
  'Microwave a potato 4 min, split it steaming, bury in 100g ham and cheddar, melt 30 sec, crown cold Greek yogurt, spring onion, cracked pepper: loaded-potato bliss, ~36g protein.';

// Playtested before this revision: ENTRY_OUT=/tmp/one-bowl-entry.txt
// node main.ts printed the line with "(177/180 characters, 1 line)" and
// wrote 178 bytes (177 code points + newline). Wording unchanged by the
// revision below; it only hardens the write path.

const out = process.env.ENTRY_OUT ?? '/output/entry.txt';
const count = [...LINE].length;
if (count < 1 || count > 180) throw new Error(`line is ${count} chars, gate is 1-180`);
if (LINE.includes('\n') || LINE.trim() !== LINE) throw new Error('line must be one trimmed line');
// Reject invisible characters that could desync the counted length from
// what the judge reads: NBSP, zero-width space/joiners, BOM.
if (/[\u00a0\u200b\u200c\u200d\ufeff]/.test(LINE)) throw new Error('line contains invisible characters');

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + '\n', 'utf8');
// Read back and verify byte-exactly what landed on disk.
const written = readFileSync(out, 'utf8');
if (written !== LINE + '\n') throw new Error('read-back mismatch after write');
console.log(LINE);
console.log(`(${count}/180 characters, 1 line)`);
