---
title: "Repair vs Replace Decider"
tagline: "Compare a repair quote to replacement cost and get a repair or replace call."
category: "home"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/repair-vs-replace-decider.md"
source_verified: false
origin: "directory"
includes:
  - "A side-by-side cost table: repair quote, replacement price, and install or haul-away fees"
  - "A remaining-life estimate for the repaired item, with the age and condition behind it"
  - "A cost-per-year comparison for repairing now versus replacing now"
  - "A repair-risk list: other parts likely to fail soon, based on age and symptoms"
  - "A clear verdict with the math shown, plus the price at which the answer flips"
version: "1.0.0"
date_added: "2026-12-27"
safety_notes: "It never books a repair, orders a replacement, or contacts a contractor or store. It never diagnoses a fault from symptoms alone, never treats an estimate as a final price, and flags safety issues such as gas, electrical, or structural problems for a qualified professional instead of a cost comparison."
install_prompt: |
  To install the Repair vs Replace Decider skill, save the skill source below as ~/workspace/skills/repair-vs-replace-decider/SKILL.md, then tell Muse to use it whenever an appliance, tool, or household item breaks and you are weighing a repair quote against buying a replacement.

  --- SOURCE ---
  ---
  name: repair-vs-replace-decider
  description: Compare a repair quote against the full cost of a replacement and decide whether to repair or replace an appliance, tool, or household item. Use when the user has a repair estimate, asks whether fixing something is worth it, is weighing a new appliance against fixing the old one, or wants the break-even price where replacement starts to win.
  ---

  ## Purpose
  A repair quote is hard to judge on its own. A 300 dollar fix sounds steep until a replacement costs 1,200 dollars delivered and installed, and it sounds cheap until the machine is 14 years old with two other parts wearing out. This skill puts the repair and the replacement on the same footing: total cost today, likely years of service each path buys, and the cost per year that follows. The result is a clear call, repair or replace, with the math shown and the price point where the answer would flip.

  ## Workflow
  1. Collect the item: what it is, brand and model if known, age, purchase price, and what stopped working. Note any earlier repairs and what they cost.
  2. Collect the repair path: the quote, what it covers, parts and labor split if given, how long the repair is warranted, and how soon it can be done.
  3. Collect the replacement path: price of a comparable new item, plus delivery, installation, haul-away, and any hookup parts or permits the swap needs.
  4. Estimate remaining life both ways. A repaired item keeps its age and its other worn parts, so use the age, condition, and repair history to set a realistic range. A new item gets its expected service life and warranty terms.
  5. Do the math: cost per year for the repair path and for the replacement path, total cost over the next five years under each path, and the repair price at which the two paths tie.
  6. List the repair risks: other parts near the end of their life, parts that are getting hard to find, and downtime if the repair takes days while a replacement could arrive sooner.
  7. Give the verdict in one line, then the table behind it. If the two paths are close, say so and name the tie-breakers, such as downtime, warranty length, or energy use.

  ## Output Contract
  - A one-line verdict: repair, replace, or too close to call, with the deciding factor named.
  - A side-by-side cost table covering the repair quote, replacement price, and delivery, install, and haul-away fees.
  - A remaining-life estimate for the repaired item and the expected life of a new one, each with its basis.
  - A cost-per-year comparison and a five-year total for each path.
  - The break-even repair price where the answer flips, and a repair-risk list for parts likely to fail next.

  ## Operating Rules
  - Never book a repair, order a replacement, or contact a contractor or store. Deliver the comparison and let the user act.
  - Never diagnose a fault from symptoms alone. Work from the quote and details the user provides, and mark unknowns as unknowns.
  - Treat every quote as an estimate. Show how the verdict changes if the final repair bill comes in higher.
  - Flag safety problems first. Gas leaks, electrical faults, and structural damage go to a qualified professional, not into a cost comparison.
  - Compare like with like: a basic replacement against the repair, with any upgrade priced separately so the math stays honest.
source: |
  ---
  name: repair-vs-replace-decider
  description: Compare a repair quote against the full cost of a replacement and decide whether to repair or replace an appliance, tool, or household item. Use when the user has a repair estimate, asks whether fixing something is worth it, is weighing a new appliance against fixing the old one, or wants the break-even price where replacement starts to win.
  ---

  ## Purpose
  A repair quote is hard to judge on its own. A 300 dollar fix sounds steep until a replacement costs 1,200 dollars delivered and installed, and it sounds cheap until the machine is 14 years old with two other parts wearing out. This skill puts the repair and the replacement on the same footing: total cost today, likely years of service each path buys, and the cost per year that follows. The result is a clear call, repair or replace, with the math shown and the price point where the answer would flip.

  ## Workflow
  1. Collect the item: what it is, brand and model if known, age, purchase price, and what stopped working. Note any earlier repairs and what they cost.
  2. Collect the repair path: the quote, what it covers, parts and labor split if given, how long the repair is warranted, and how soon it can be done.
  3. Collect the replacement path: price of a comparable new item, plus delivery, installation, haul-away, and any hookup parts or permits the swap needs.
  4. Estimate remaining life both ways. A repaired item keeps its age and its other worn parts, so use the age, condition, and repair history to set a realistic range. A new item gets its expected service life and warranty terms.
  5. Do the math: cost per year for the repair path and for the replacement path, total cost over the next five years under each path, and the repair price at which the two paths tie.
  6. List the repair risks: other parts near the end of their life, parts that are getting hard to find, and downtime if the repair takes days while a replacement could arrive sooner.
  7. Give the verdict in one line, then the table behind it. If the two paths are close, say so and name the tie-breakers, such as downtime, warranty length, or energy use.

  ## Output Contract
  - A one-line verdict: repair, replace, or too close to call, with the deciding factor named.
  - A side-by-side cost table covering the repair quote, replacement price, and delivery, install, and haul-away fees.
  - A remaining-life estimate for the repaired item and the expected life of a new one, each with its basis.
  - A cost-per-year comparison and a five-year total for each path.
  - The break-even repair price where the answer flips, and a repair-risk list for parts likely to fail next.

  ## Operating Rules
  - Never book a repair, order a replacement, or contact a contractor or store. Deliver the comparison and let the user act.
  - Never diagnose a fault from symptoms alone. Work from the quote and details the user provides, and mark unknowns as unknowns.
  - Treat every quote as an estimate. Show how the verdict changes if the final repair bill comes in higher.
  - Flag safety problems first. Gas leaks, electrical faults, and structural damage go to a qualified professional, not into a cost comparison.
  - Compare like with like: a basic replacement against the repair, with any upgrade priced separately so the math stays honest.
---

When a washer, furnace, or power tool breaks, the repair quote rarely tells the whole story. This skill lines the quote up against the true cost of a replacement, including delivery, installation, and haul-away, then weighs both against how many years of service each path is likely to buy. A cheap repair on a young machine usually wins. The same repair on a machine near the end of its life, with other parts wearing out, often loses to a new one with a warranty. You get a one-line verdict, the cost-per-year math behind it, a list of what might fail next, and the break-even price where the answer flips, so a higher final bill does not catch you off guard.

## What it includes

- A side-by-side cost table: repair quote, replacement price, and install or haul-away fees
- A remaining-life estimate for the repaired item, with the age and condition behind it
- A cost-per-year comparison for repairing now versus replacing now
- A repair-risk list: other parts likely to fail soon, based on age and symptoms
- A clear verdict with the math shown, plus the price at which the answer flips

## Example

A user has a nine-year-old washing machine with a 420 dollar quote to replace the control board. A comparable new machine costs 850 dollars, plus 90 dollars for delivery, installation, and haul-away. The drain pump was replaced last year, and the door seal and drum bearings are original.

**Verdict: Replace, because the repaired machine's short remaining life makes each year of service cost more.**

| Cost or measure | Repair | Replace |
| --- | --- | --- |
| Repair quote | 420 dollars | 0 dollars |
| Replacement price | 0 dollars | 850 dollars |
| Delivery, installation, and haul-away | 0 dollars | 90 dollars |
| Total today | 420 dollars | 940 dollars |
| Years of service | 3 (range 2 to 4) | 10 |
| Cost per year | 140 dollars | 94 dollars |
| Five-year total | 1,360 dollars | 940 dollars |

- **Remaining life, repaired:** 2 to 4 years, based on its age of nine years, the recent pump replacement, and the original door seal and bearings. The math uses 3.
- **Expected life, new:** 10 years, based on the design life of ten or more years stated in the listing the user provided.
- **Five-year total:** The repair path is 420 dollars now plus a 940 dollar replacement in about year three, assuming the same price. Both totals leave out energy, water, later repairs, and the value left in a machine at year five.
- **Break-even repair price:** 282 dollars (3 years at 94 dollars per year). Below that, repair wins on cost per year. A final bill above 420 dollars only strengthens the replace verdict.
- **Repair risks:** The door seal and drum bearings are the parts to watch, based on age. Neither has been diagnosed as faulty.
