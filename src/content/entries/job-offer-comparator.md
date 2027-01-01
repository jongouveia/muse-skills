---
title: "Job Offer Comparator"
tagline: "Give it two job offers and get the full pay picture side by side."
category: "money"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/job-offer-comparator.md"
source_verified: false
origin: "directory"
includes:
  - "A side-by-side table of base pay, bonus, equity, benefits, and time off"
  - "A first year and steady year total for each offer, with the math shown"
  - "A cost check for health premiums, commute, and unpaid gaps between jobs"
  - "A list of what is missing or unclear in each offer, ready to ask about"
  - "A plain verdict naming which offer pays more and what could change that"
version: "1.0.0"
date_added: "2027-01-01"
safety_notes: "It never accepts, declines, or negotiates an offer, and never contacts an employer. It copies figures exactly as shown in the offer material, marks missing terms as not shown, treats equity and bonus payouts as uncertain, and flags tax, legal, and benefits questions for a qualified professional instead of answering them."
install_prompt: |
  To install the Job Offer Comparator skill, save the skill source below as ~/workspace/skills/job-offer-comparator/SKILL.md, then tell Muse to use it whenever you want two or more job offers compared on total pay, benefits, and costs, with the gaps in each offer named.

  --- SOURCE ---
  ---
  name: job-offer-comparator
  description: Compare two or more job offers on base pay, bonus, equity, benefits, time off, and costs, with first year and steady year totals. Use when the user shares offer letters or offer details, asks which job pays more, weighs a new offer against a current role, or wants to know what to ask before deciding.
  ---

  ## Purpose
  A higher salary can still be the smaller offer once bonus targets, health premiums, equity vesting, and time off enter the picture. This skill lines up every offer the user shares on the same terms, totals the first year separately from a steady year, and subtracts the costs that come with each job. Signing bonuses and relocation money count once, in the year they arrive. Equity and bonus payouts are shown as ranges or targets, never as certain income. Anything an offer letter does not state is marked as not shown, so the user can ask before signing.

  ## Workflow
  1. Collect each offer: base pay, bonus target and payout timing, signing bonus, equity grant and vesting schedule, health premiums, retirement match, time off, start date, and work location or remote terms.
  2. Normalize the figures: annualize hourly or contract rates with the hours stated, and note pay frequency where it affects the first year.
  3. Total two ways: a first year total with one time money included, and a steady year total without it, with each line shown.
  4. Subtract job costs: health premiums for the coverage tier the user needs, commute cost and time, parking, and any unpaid gap before the start date.
  5. List what is missing: unclear bonus rules, vesting cliffs, review timing, noncompete or repayment clauses, and benefits start dates.
  6. Give the verdict: which offer pays more in year one and in a steady year, by how much, and which unknowns could flip the answer.

  ## Output Contract
  - A side-by-side table with one column per offer: base pay, bonus, equity, benefits, time off, and costs.
  - A first year total and a steady year total for each offer, with the math shown line by line.
  - A cost check covering health premiums, commute, and any unpaid gap between jobs.
  - A missing or unclear list per offer, phrased as questions the user can ask the recruiter.
  - A plain verdict naming the stronger offer on pay, the margin, and what could change it.

  ## Operating Rules
  - Copy figures exactly as shown in the offer material. If a term is missing, write not shown and never fill it in from a typical package.
  - Treat bonus targets and equity value as uncertain. Show the target or grant terms, label any value as an estimate, and state the assumptions behind it.
  - Keep one time money out of the steady year total, and say plainly when a signing bonus is doing the heavy lifting in year one.
  - Never accept, decline, or negotiate an offer, and never contact an employer. Deliver the comparison and the questions, and let the user decide.
  - Flag tax treatment, noncompete clauses, and benefits eligibility as questions for a qualified professional, not as points this skill settles.
source: |
  ---
  name: job-offer-comparator
  description: Compare two or more job offers on base pay, bonus, equity, benefits, time off, and costs, with first year and steady year totals. Use when the user shares offer letters or offer details, asks which job pays more, weighs a new offer against a current role, or wants to know what to ask before deciding.
  ---

  ## Purpose
  A higher salary can still be the smaller offer once bonus targets, health premiums, equity vesting, and time off enter the picture. This skill lines up every offer the user shares on the same terms, totals the first year separately from a steady year, and subtracts the costs that come with each job. Signing bonuses and relocation money count once, in the year they arrive. Equity and bonus payouts are shown as ranges or targets, never as certain income. Anything an offer letter does not state is marked as not shown, so the user can ask before signing.

  ## Workflow
  1. Collect each offer: base pay, bonus target and payout timing, signing bonus, equity grant and vesting schedule, health premiums, retirement match, time off, start date, and work location or remote terms.
  2. Normalize the figures: annualize hourly or contract rates with the hours stated, and note pay frequency where it affects the first year.
  3. Total two ways: a first year total with one time money included, and a steady year total without it, with each line shown.
  4. Subtract job costs: health premiums for the coverage tier the user needs, commute cost and time, parking, and any unpaid gap before the start date.
  5. List what is missing: unclear bonus rules, vesting cliffs, review timing, noncompete or repayment clauses, and benefits start dates.
  6. Give the verdict: which offer pays more in year one and in a steady year, by how much, and which unknowns could flip the answer.

  ## Output Contract
  - A side-by-side table with one column per offer: base pay, bonus, equity, benefits, time off, and costs.
  - A first year total and a steady year total for each offer, with the math shown line by line.
  - A cost check covering health premiums, commute, and any unpaid gap between jobs.
  - A missing or unclear list per offer, phrased as questions the user can ask the recruiter.
  - A plain verdict naming the stronger offer on pay, the margin, and what could change it.

  ## Operating Rules
  - Copy figures exactly as shown in the offer material. If a term is missing, write not shown and never fill it in from a typical package.
  - Treat bonus targets and equity value as uncertain. Show the target or grant terms, label any value as an estimate, and state the assumptions behind it.
  - Keep one time money out of the steady year total, and say plainly when a signing bonus is doing the heavy lifting in year one.
  - Never accept, decline, or negotiate an offer, and never contact an employer. Deliver the comparison and the questions, and let the user decide.
  - Flag tax treatment, noncompete clauses, and benefits eligibility as questions for a qualified professional, not as points this skill settles.
---

Two offer letters rarely line up. One leads with base salary, the other with a signing bonus, and the benefits details sit in attachments nobody reads until after signing. This skill puts every offer on the same footing: base pay, bonus target, equity terms, health premiums, retirement match, time off, and the costs of getting to work. It totals the first year on its own, because one time money flatters year one, then shows a steady year without it. Terms an offer does not state are marked as not shown and turned into questions, so gaps get closed before a signature instead of after.

## What it includes

- A side-by-side table of base pay, bonus, equity, benefits, and time off
- A first year and steady year total for each offer, with the math shown
- A cost check for health premiums, commute, and unpaid gaps between jobs
- A list of what is missing or unclear in each offer, ready to ask about
- A plain verdict naming which offer pays more and what could change that

## Example

A user shares two offers and needs family health coverage. The user also says their current base pay is $2,000 a week, both new jobs would leave a 2 week unpaid gap, and monthly commute costs would be $200 for Offer A and $100 for Offer B.

### Side by side

| Term | Offer A | Offer B |
| --- | --- | --- |
| Base pay | $125,000 | $112,000 |
| Bonus | 5% target; signing bonus not shown | 10% target; $10,000 signing bonus |
| Equity | Not shown | $20,000 grant, vesting 25% per year over 4 years |
| Benefits | Family coverage; 3% retirement match | Family coverage; 4% retirement match |
| Time off | 15 days | 20 days |
| Costs | $650 monthly premium; $200 monthly commute; 2 week gap | $250 monthly premium; $100 monthly commute; 2 week gap |

### Totals, line by line

Bonuses are estimates that assume payment at target, including in year one. The match assumes the user contributes enough to get all of it for the full year.

| Line | A first year | A steady year | B first year | B steady year |
| --- | --- | --- | --- | --- |
| Base pay | $125,000 | $125,000 | $112,000 | $112,000 |
| Bonus (A: 5% of base, B: 10% of base) | +$6,250 | +$6,250 | +$11,200 | +$11,200 |
| Retirement match (A: 3% of base, B: 4% of base) | +$3,750 | +$3,750 | +$4,480 | +$4,480 |
| Signing bonus | not shown | not shown | +$10,000 | $0 |
| Health premiums (monthly x 12) | -$7,800 | -$7,800 | -$3,000 | -$3,000 |
| Commute (monthly x 12) | -$2,400 | -$2,400 | -$1,200 | -$1,200 |
| Unpaid gap (2 weeks x $2,000) | -$4,000 | $0 | -$4,000 | $0 |
| **Total** | **$120,800** | **$124,800** | **$129,480** | **$123,480** |

Equity is not added to any total. At grant value, Offer B's equity is an estimated $5,000 a year, and the actual value can differ.

### Cost check

- Health premiums: Offer A costs $7,800 a year and Offer B costs $3,000, a $4,800 difference.
- Commute: Offer A costs $2,400 a year and Offer B costs $1,200, a $1,200 difference.
- Unpaid gap: each offer costs $4,000 in year one.

### Questions for the recruiter

Offer A:

- Is there a signing bonus or an equity grant?
- When is the bonus paid, and is the first year prorated?
- What date do health coverage and the retirement match start?

Offer B:

- When is the bonus paid, and is the first year prorated?
- What date do health coverage and the retirement match start?
- What are the repayment terms for the signing bonus? The letter mentions a clause but does not spell it out.
- Is there a vesting cliff, and what happens to unvested equity if employment ends?

### Verdict

- **First year:** Offer B pays more, by $8,680. The $10,000 signing bonus is doing the heavy lifting: without it, Offer A leads by $1,320.
- **Steady year:** Offer A pays more, by $1,320. This margin is narrow.
- **What could change it:** If Offer B's equity vests at the estimated $5,000 a year, Offer B leads the steady year by $3,680. If Offer B's bonus is not paid in year one while Offer A's is paid at target, Offer A leads the first year by $2,520.
