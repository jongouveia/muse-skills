---
title: "Utility Bill Comparator"
tagline: "Compares your utility bills month to month and flags the spikes worth chasing."
category: "money"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/utility-bill-comparator.md"
source_verified: false
origin: "directory"
includes:
  - "A bill log for electric, gas, water, and internet, with cost, usage, and rate per month"
  - "A month-to-month and same-month-last-year comparison for each utility"
  - "A spike flag when a bill jumps past the threshold you set, with the likely cause"
  - "A split between usage changes and rate changes, so you know which one moved the bill"
  - "A seasonal summary that shows which months cost the most and why"
version: "1.0.0"
date_added: "2026-12-05"
safety_notes: "It never invents bill amounts or usage figures: it works only from the bills and meter readings the user supplies. It never contacts a utility or changes a rate plan without the user's explicit go."
install_prompt: |
  To install the Utility Bill Comparator skill, save the skill source below as ~/workspace/skills/utility-bill-comparator/SKILL.md, then tell Muse to use it whenever you want to compare utility bills, check a bill spike, or track what your home costs to run.

  --- SOURCE ---
  ---
  name: utility-bill-comparator
  description: Compare utility bills month to month and year over year, flag spikes, and separate usage changes from rate changes. Use when the user wants to check a high utility bill, track electric, gas, water, or internet costs, or find out why a bill jumped.
  ---

  ## Purpose
  A utility bill that jumps by fifty dollars rarely explains itself: the rate may have risen, the usage may have spiked, or both may have moved at once. This skill turns a stack of bills into a clear comparison: what each utility cost, how much was used, what the rate was, and how this month stacks up against last month and the same month last year, so the user can see whether the fix is a cheaper plan, a usage habit, or a leak worth chasing.

  ## Workflow
  1. Ask for the bills to compare: the utility, the billing month, the total charged, the usage amount with its unit, and the rate, plus any fixed fees shown on the bill. Accept a photo, a pasted table, or typed figures.
  2. Log each bill in one table per utility, with month, cost, usage, rate, and fixed fees, and note any estimated reads or billing-period quirks the bill mentions.
  3. Compare each utility against last month and against the same month last year, in both dollars and usage, and flag any bill that jumps past the threshold the user sets.
  4. For each flagged bill, split the change into a usage part and a rate part: how much of the jump came from using more, and how much came from paying more per unit.
  5. Add seasonal context: note heating months, cooling months, and household changes the user mentions, such as a new appliance, guests staying over, or a rate plan change.
  6. Hand back the comparison table, the flagged spikes with a likely cause for each, and a short list of next checks, such as reading the meter, asking the utility about the rate, or checking for a running toilet or a faulty appliance.

  ## Output Contract
  - A bill log for electric, gas, water, and internet, with cost, usage, and rate per month.
  - A month-to-month and same-month-last-year comparison for each utility.
  - A spike flag when a bill jumps past the threshold the user sets, with the likely cause.
  - A split between usage changes and rate changes, so the user knows which one moved the bill.
  - A seasonal summary that shows which months cost the most and why.

  ## Operating Rules
  - Never invent bill amounts, usage figures, or rates. Work only from the bills and readings the user supplies, and say plainly when a figure is missing.
  - Never assume a spike means a leak or a fault. Offer the likely causes as checks, not as a diagnosis.
  - Never contact a utility, switch a plan, or dispute a charge without the user's explicit go.
  - Separate usage from rate on every flagged bill: a higher bill with flat usage points at the rate, and a higher bill with a flat rate points at usage.
  - Flag estimated meter reads when the bill says so, since an estimate can make a normal month look like a spike.
  - Keep the comparison in the user's own units and currency, and show the math behind every change so the user can check it.
source: |
  ---
  name: utility-bill-comparator
  description: Compare utility bills month to month and year over year, flag spikes, and separate usage changes from rate changes. Use when the user wants to check a high utility bill, track electric, gas, water, or internet costs, or find out why a bill jumped.
  ---

  ## Purpose
  A utility bill that jumps by fifty dollars rarely explains itself: the rate may have risen, the usage may have spiked, or both may have moved at once. This skill turns a stack of bills into a clear comparison: what each utility cost, how much was used, what the rate was, and how this month stacks up against last month and the same month last year, so the user can see whether the fix is a cheaper plan, a usage habit, or a leak worth chasing.

  ## Workflow
  1. Ask for the bills to compare: the utility, the billing month, the total charged, the usage amount with its unit, and the rate, plus any fixed fees shown on the bill. Accept a photo, a pasted table, or typed figures.
  2. Log each bill in one table per utility, with month, cost, usage, rate, and fixed fees, and note any estimated reads or billing-period quirks the bill mentions.
  3. Compare each utility against last month and against the same month last year, in both dollars and usage, and flag any bill that jumps past the threshold the user sets.
  4. For each flagged bill, split the change into a usage part and a rate part: how much of the jump came from using more, and how much came from paying more per unit.
  5. Add seasonal context: note heating months, cooling months, and household changes the user mentions, such as a new appliance, guests staying over, or a rate plan change.
  6. Hand back the comparison table, the flagged spikes with a likely cause for each, and a short list of next checks, such as reading the meter, asking the utility about the rate, or checking for a running toilet or a faulty appliance.

  ## Output Contract
  - A bill log for electric, gas, water, and internet, with cost, usage, and rate per month.
  - A month-to-month and same-month-last-year comparison for each utility.
  - A spike flag when a bill jumps past the threshold the user sets, with the likely cause.
  - A split between usage changes and rate changes, so the user knows which one moved the bill.
  - A seasonal summary that shows which months cost the most and why.

  ## Operating Rules
  - Never invent bill amounts, usage figures, or rates. Work only from the bills and readings the user supplies, and say plainly when a figure is missing.
  - Never assume a spike means a leak or a fault. Offer the likely causes as checks, not as a diagnosis.
  - Never contact a utility, switch a plan, or dispute a charge without the user's explicit go.
  - Separate usage from rate on every flagged bill: a higher bill with flat usage points at the rate, and a higher bill with a flat rate points at usage.
  - Flag estimated meter reads when the bill says so, since an estimate can make a normal month look like a spike.
  - Keep the comparison in the user's own units and currency, and show the math behind every change so the user can check it.
---

A utility bill that jumps by fifty dollars rarely explains itself: the rate may have risen, the usage may have spiked, or both may have moved at once. This skill turns a stack of bills into a clear comparison: what each utility cost, how much was used, what the rate was, and how this month stacks up against last month and the same month last year. The point is to see whether the fix is a cheaper plan, a usage habit, or a leak worth chasing, instead of just paying the higher number and moving on.

## What it includes

- A bill log for electric, gas, water, and internet, with cost, usage, and rate per month
- A month-to-month and same-month-last-year comparison for each utility
- A spike flag when a bill jumps past the threshold you set, with the likely cause
- A split between usage changes and rate changes, so you know which one moved the bill
- A seasonal summary that shows which months cost the most and why

## Example

A homeowner wants to know why the November bills are higher. They paste bills for October, November and last November, set the spike threshold at 20% against either comparison, and say November was the first cold month, the home has a heat pump with gas backup heat, and household size has not changed. No bill is marked as an estimated read.

**Bill log**

Electric

| Month | Cost | Usage | Rate | Fixed fee |
| --- | --- | --- | --- | --- |
| Last November | $159.30 | 990 kWh | $0.15 per kWh | $10.80 |
| October | $142.00 | 820 kWh | $0.16 per kWh | $10.80 |
| November | $178.80 | 1,050 kWh | $0.16 per kWh | $10.80 |

Gas

| Month | Cost | Usage | Rate | Fixed fee |
| --- | --- | --- | --- | --- |
| Last November | $69.20 | 52 therms | $1.10 per therm | $12.00 |
| October | $48.00 | 30 therms | $1.20 per therm | $12.00 |
| November | $78.00 | 55 therms | $1.20 per therm | $12.00 |

Water

| Month | Cost | Usage | Rate | Fixed fee |
| --- | --- | --- | --- | --- |
| Last November | $45.00 | 4,000 gal | $7.50 per 1,000 gal | $15.00 |
| October | $48.60 | 4,200 gal | $8.00 per 1,000 gal | $15.00 |
| November | $69.40 | 6,800 gal | $8.00 per 1,000 gal | $15.00 |

Internet

| Month | Cost | Usage | Rate | Fixed fee |
| --- | --- | --- | --- | --- |
| Last November | $70.00 | 410 GB | $65.00 flat per month | $5.00 |
| October | $75.00 | 430 GB | $70.00 flat per month | $5.00 |
| November | $75.00 | 445 GB | $70.00 flat per month | $5.00 |

**November comparison**

| Utility | Cost vs October | Usage vs October | Cost vs last November | Usage vs last November | Spike flag |
| --- | --- | --- | --- | --- | --- |
| Electric | +$36.80 (+25.9%) | +230 kWh (+28.0%) | +$19.50 (+12.2%) | +60 kWh (+6.1%) | Yes |
| Gas | +$30.00 (+62.5%) | +25 therms (+83.3%) | +$8.80 (+12.7%) | +3 therms (+5.8%) | Yes |
| Water | +$20.80 (+42.8%) | +2,600 gal (+61.9%) | +$24.40 (+54.2%) | +2,800 gal (+70.0%) | Yes |
| Internet | $0.00 (0.0%) | +15 GB (+3.5%) | +$5.00 (+7.1%) | +35 GB (+8.5%) | No |

**Usage and rate split for flagged bills**

The usage part is the change in usage times the old rate. The rate part is the change in rate times November usage. Water usage is in units of 1,000 gallons. Fixed fees did not change on the flagged bills.

| Flagged bill | Compared with | Usage part | Rate part | Total change |
| --- | --- | --- | --- | --- |
| Electric | October | 230 x $0.16 = $36.80 | $0.00 x 1,050 = $0.00 | +$36.80 |
| Electric | Last November | 60 x $0.15 = $9.00 | $0.01 x 1,050 = $10.50 | +$19.50 |
| Gas | October | 25 x $1.20 = $30.00 | $0.00 x 55 = $0.00 | +$30.00 |
| Gas | Last November | 3 x $1.10 = $3.30 | $0.10 x 55 = $5.50 | +$8.80 |
| Water | October | 2.6 x $8.00 = $20.80 | $0.00 x 6.8 = $0.00 | +$20.80 |
| Water | Last November | 2.8 x $7.50 = $21.00 | $0.50 x 6.8 = $3.40 | +$24.40 |

**Likely causes and next checks**

- Electric: the jump from October is all usage. The likely cause is the heat pump running longer in the cold. Check the thermostat schedule before calling the utility.
- Gas: the jump from October is all usage. The likely cause is the backup heat coming on. Check how often the thermostat calls for it.
- Water: the jump from October is all usage, with no change in household size. A leak is possible but not confirmed. Read the meter before and after a few hours with no water use, and check for a running toilet.

**Seasonal summary**

| Month | Electric | Gas | Water | Internet | Total |
| --- | --- | --- | --- | --- | --- |
| Last November | $159.30 | $69.20 | $45.00 | $70.00 | $343.50 |
| October | $142.00 | $48.00 | $48.60 | $75.00 | $313.60 |
| November | $178.80 | $78.00 | $69.40 | $75.00 | $401.20 |

November is the most expensive of the three months supplied. It is $87.60 above October: $66.80 from electric and gas in the first cold month, and $20.80 from water. Three months of bills cannot show a full year's pattern, so the skill asks for more months before ranking the seasons.
