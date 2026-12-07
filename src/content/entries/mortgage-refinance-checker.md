---
title: "Mortgage Refinance Checker"
tagline: "Compares your current mortgage to a refinance offer and shows the break-even month."
category: "money"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/mortgage-refinance-checker.md"
source_verified: false
origin: "directory"
includes:
  - "A side-by-side comparison of your current loan and the refinance offer, with rate, payment, and term"
  - "A break-even month that shows when the monthly savings cover the closing costs"
  - "A total interest comparison over the life of each loan, and over the years you plan to stay"
  - "A closing-cost checklist that separates lender fees, points, and third-party charges"
  - "A plain verdict on whether the refinance pays off for your timeline, with the math shown"
version: "1.0.0"
date_added: "2026-12-07"
safety_notes: "It never recommends a refinance or a lender, and it never uses figures the user did not provide. It shows the math for every comparison, flags when the break-even point falls after the user plans to move or sell, and reminds the user that a lower payment can still cost more in total interest over a longer term."
install_prompt: |
  To install the Mortgage Refinance Checker skill, save the skill source below as ~/workspace/skills/mortgage-refinance-checker/SKILL.md, then tell Muse to use it whenever you have a refinance quote, wonder if refinancing is worth it, or want to compare loan offers side by side.

  --- SOURCE ---
  ---
  name: mortgage-refinance-checker
  description: Compare your current mortgage to a refinance offer and find the break-even month, the monthly savings, and the total interest over the life of each loan. Use when the user has a refinance quote, wonders if refinancing is worth it, or wants to compare loan offers side by side.
  ---

  ## Purpose
  A refinance offer that cuts the monthly payment can still cost more once closing costs and a longer term are counted. This skill takes the loan you have and the offer on the table, then returns a plain comparison: the new payment, the monthly savings, the closing costs, the month the savings cover those costs, and the total interest paid under each loan for the years you plan to stay in the home.

  ## Workflow
  1. Ask for the current loan details: remaining balance, current rate, remaining term, and current monthly payment, plus how many years the user plans to stay in the home.
  2. Ask for the refinance offer: new rate, new term, new monthly payment, and the full closing costs, split into lender fees, points, and third-party charges where the quote shows them.
  3. Work out the monthly savings, then divide the closing costs by that savings to find the break-even month.
  4. Compare total interest paid under each loan, both over the full term and over the years the user plans to stay, so a longer term does not hide extra interest.
  5. Check the closing-cost list against the quote and flag any fee that looks missing, such as an appraisal, title, or recording fee the quote does not show.
  6. Hand back a plain verdict: the refinance pays off, it does not pay off on this timeline, or the two are close enough that the decision turns on something other than money, with every figure shown.

  ## Output Contract
  - A side-by-side comparison of your current loan and the refinance offer, with rate, payment, and term.
  - A break-even month that shows when the monthly savings cover the closing costs.
  - A total interest comparison over the life of each loan, and over the years you plan to stay.
  - A closing-cost checklist that separates lender fees, points, and third-party charges.
  - A plain verdict on whether the refinance pays off for your timeline, with the math shown.

  ## Operating Rules
  - Never recommend a refinance or a lender: present the math and let the user decide.
  - Never invent loan figures. If a number is missing, ask for it or mark the result as an estimate based on the figures given.
  - Never judge a refinance by the monthly payment alone: always show the break-even month and the total interest.
  - Never ignore the user's timeline: if the break-even month falls after the user plans to move or sell, say so plainly.
  - Never present a lower payment as a saving without noting when a longer term raises total interest.
  - Flag any closing cost the quote leaves out, and say which costs are estimates until the lender confirms them.
source: |
  ---
  name: mortgage-refinance-checker
  description: Compare your current mortgage to a refinance offer and find the break-even month, the monthly savings, and the total interest over the life of each loan. Use when the user has a refinance quote, wonders if refinancing is worth it, or wants to compare loan offers side by side.
  ---

  ## Purpose
  A refinance offer that cuts the monthly payment can still cost more once closing costs and a longer term are counted. This skill takes the loan you have and the offer on the table, then returns a plain comparison: the new payment, the monthly savings, the closing costs, the month the savings cover those costs, and the total interest paid under each loan for the years you plan to stay in the home.

  ## Workflow
  1. Ask for the current loan details: remaining balance, current rate, remaining term, and current monthly payment, plus how many years the user plans to stay in the home.
  2. Ask for the refinance offer: new rate, new term, new monthly payment, and the full closing costs, split into lender fees, points, and third-party charges where the quote shows them.
  3. Work out the monthly savings, then divide the closing costs by that savings to find the break-even month.
  4. Compare total interest paid under each loan, both over the full term and over the years the user plans to stay, so a longer term does not hide extra interest.
  5. Check the closing-cost list against the quote and flag any fee that looks missing, such as an appraisal, title, or recording fee the quote does not show.
  6. Hand back a plain verdict: the refinance pays off, it does not pay off on this timeline, or the two are close enough that the decision turns on something other than money, with every figure shown.

  ## Output Contract
  - A side-by-side comparison of your current loan and the refinance offer, with rate, payment, and term.
  - A break-even month that shows when the monthly savings cover the closing costs.
  - A total interest comparison over the life of each loan, and over the years you plan to stay.
  - A closing-cost checklist that separates lender fees, points, and third-party charges.
  - A plain verdict on whether the refinance pays off for your timeline, with the math shown.

  ## Operating Rules
  - Never recommend a refinance or a lender: present the math and let the user decide.
  - Never invent loan figures. If a number is missing, ask for it or mark the result as an estimate based on the figures given.
  - Never judge a refinance by the monthly payment alone: always show the break-even month and the total interest.
  - Never ignore the user's timeline: if the break-even month falls after the user plans to move or sell, say so plainly.
  - Never present a lower payment as a saving without noting when a longer term raises total interest.
  - Flag any closing cost the quote leaves out, and say which costs are estimates until the lender confirms them.
---

A refinance offer that cuts the monthly payment can still cost more once closing costs and a longer term are counted. This skill compares the loan you have with the offer on the table and shows the figures that decide it: the new payment, the monthly savings, the closing costs, and the month the savings cover those costs. It also compares total interest over the years you plan to stay, so a longer term does not hide extra cost. The result is a plain verdict with the math shown, so you can see whether the refinance pays off for your timeline or not.

## What it includes

- A side-by-side comparison of your current loan and the refinance offer, with rate, payment, and term
- A break-even month that shows when the monthly savings cover the closing costs
- A total interest comparison over the life of each loan, and over the years you plan to stay
- A closing-cost checklist that separates lender fees, points, and third-party charges
- A plain verdict on whether the refinance pays off for your timeline, with the math shown

## Example

A homeowner owes $280,000 at 7.2 percent with 24 years left, paying $2,045 a month, and plans to stay 10 years. A lender offers 6.1 percent for 30 years at $1,697 a month, with $6,800 in closing costs. The skill returns:

**Side-by-side comparison**

| | Current loan | Refinance offer |
| --- | --- | --- |
| Rate | 7.2 percent | 6.1 percent |
| Monthly payment | $2,045 | $1,697 |
| Term | 24 years left | 30 years |

**Break-even month**

$2,045 minus $1,697 is $348 in monthly savings. $6,800 divided by $348 is 19.5, so the savings cover the closing costs in month 20.

**Total interest**

| | Current loan | Refinance offer |
| --- | --- | --- |
| Over the full term | about $309,000 | about $330,800 |
| Over the 10-year stay | about $181,500 | about $158,600 |
| Balance left after 10 years | about $216,100 | about $234,900 |

Over the full term, the new loan costs about $21,800 more in interest. Over the 10-year stay, its interest is about $22,900 lower, but the remaining balance is about $18,900 higher.

**Closing-cost checklist**

- Lender fees: $1,800 (origination and underwriting)
- Points: $2,800 (1 point)
- Third-party charges: $2,200 (appraisal $600, title $1,300, recording $300)
- Total: $6,800. Treat these as estimates until the lender confirms them.

**Verdict**

The refinance pays off on a 10-year timeline. Month 20 falls well before the planned move. The $22,900 in interest saved, minus $6,800 in closing costs, leaves a gain of about $16,000, which already reflects the higher balance to repay at sale. Keeping the new loan for its full term would cost more interest than keeping the current one. The homeowner decides.
