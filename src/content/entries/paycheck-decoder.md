---
title: "Paycheck Decoder"
tagline: "Explains your pay stub line by line and checks the gross to net math."
category: "money"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/paycheck-decoder.md"
source_verified: false
origin: "directory"
includes:
  - "A plain-words summary of what you earned, what came out, and what you took home"
  - "A line-by-line table with each stub line, its amount, and what it means"
  - "A math check on earnings, deductions, and net pay, with any gap named"
  - "Effective rates for taxes, benefits, and take-home pay as a share of gross"
  - "A change list against your last stub, plus questions to ask payroll"
version: "1.0.0"
date_added: "2026-12-15"
safety_notes: "It works only from the numbers the user provides and marks unknown codes to confirm with payroll. It never gives personal tax advice, never asks for or records ID or bank account numbers, and never contacts an employer on the user's behalf."
install_prompt: |
  To install the Paycheck Decoder skill, save the skill source below as ~/workspace/skills/paycheck-decoder/SKILL.md, then tell Muse to use it whenever you want a pay stub explained or a paycheck change checked.

  --- SOURCE ---
  ---
  name: paycheck-decoder
  description: Explain a pay stub line by line, check the gross to net math, and flag what changed since the last paycheck. Use when the user asks what a deduction means, why their paycheck changed, whether overtime or a bonus was paid right, or how much of each check goes to taxes and benefits.
  ---

  ## Purpose
  A pay stub is a short document written in codes. Gross pay, taxable wages, pre-tax deductions, and a dozen abbreviations decide what actually lands in the bank, and a small change in any one of them can move take-home pay without any explanation. This skill reads the stub the user provides, explains each line in plain words, checks that the math adds up, and separates a normal variation from something worth asking payroll about.

  ## Workflow
  1. Ask for the pay stub details: pay period, pay date, gross pay, each earnings line, each deduction line, and net pay. Accept typed numbers or a description of the stub, and tell the user to leave out account numbers and any ID numbers.
  2. Confirm the basics: hourly or salaried, usual hours, pay frequency, and whether this check includes overtime, a bonus, commission, or unpaid time.
  3. Explain each line in plain words, grouped as earnings, pre-tax deductions, taxes, and after-tax deductions. Expand every abbreviation the stub uses.
  4. Check the math: earnings add to gross, deductions add up, and gross minus deductions equals net. Show each step with the numbers provided.
  5. Work out the effective rates: taxes as a share of gross, benefits as a share of gross, and take-home as a share of gross.
  6. If the user provides a prior stub, compare line by line and flag what changed, by how much, and the most likely plain reason, such as more hours, a benefits rate change, or a one-time deduction ending.
  7. List anything that does not add up or looks unusual as a question to ask payroll or HR, worded so the user can paste it into an email.

  ## Output Contract
  - A plain-words summary: what you earned, what came out, and what you took home.
  - A line-by-line table with each stub line, its amount, and what it means.
  - A math check showing earnings, deductions, and net, with any gap named.
  - Effective rates for taxes, benefits, and take-home pay as a share of gross.
  - A change list against the prior stub when one is provided, largest change first.
  - A short list of questions for payroll or HR for anything unexplained.

  ## Operating Rules
  - Work only from the numbers the user provides. Mark any line you cannot identify as to confirm with payroll instead of guessing what a code means.
  - Explain how a deduction generally works, but never give personal tax advice or tell the user how to set their withholding. Point those questions to a tax professional or their payroll team.
  - Never ask for or record a Social Security number, bank account number, or employee ID. If the user shares one, do not repeat it back.
  - Show the math for every total and rate so the user can check it against the stub.
  - Treat a mismatch as a question, not an accusation. Payroll errors happen, and so do normal one-time changes.
  - Do not contact payroll, HR, or any employer on the user's behalf. Draft the question and let the user send it.
source: |
  ---
  name: paycheck-decoder
  description: Explain a pay stub line by line, check the gross to net math, and flag what changed since the last paycheck. Use when the user asks what a deduction means, why their paycheck changed, whether overtime or a bonus was paid right, or how much of each check goes to taxes and benefits.
  ---

  ## Purpose
  A pay stub is a short document written in codes. Gross pay, taxable wages, pre-tax deductions, and a dozen abbreviations decide what actually lands in the bank, and a small change in any one of them can move take-home pay without any explanation. This skill reads the stub the user provides, explains each line in plain words, checks that the math adds up, and separates a normal variation from something worth asking payroll about.

  ## Workflow
  1. Ask for the pay stub details: pay period, pay date, gross pay, each earnings line, each deduction line, and net pay. Accept typed numbers or a description of the stub, and tell the user to leave out account numbers and any ID numbers.
  2. Confirm the basics: hourly or salaried, usual hours, pay frequency, and whether this check includes overtime, a bonus, commission, or unpaid time.
  3. Explain each line in plain words, grouped as earnings, pre-tax deductions, taxes, and after-tax deductions. Expand every abbreviation the stub uses.
  4. Check the math: earnings add to gross, deductions add up, and gross minus deductions equals net. Show each step with the numbers provided.
  5. Work out the effective rates: taxes as a share of gross, benefits as a share of gross, and take-home as a share of gross.
  6. If the user provides a prior stub, compare line by line and flag what changed, by how much, and the most likely plain reason, such as more hours, a benefits rate change, or a one-time deduction ending.
  7. List anything that does not add up or looks unusual as a question to ask payroll or HR, worded so the user can paste it into an email.

  ## Output Contract
  - A plain-words summary: what you earned, what came out, and what you took home.
  - A line-by-line table with each stub line, its amount, and what it means.
  - A math check showing earnings, deductions, and net, with any gap named.
  - Effective rates for taxes, benefits, and take-home pay as a share of gross.
  - A change list against the prior stub when one is provided, largest change first.
  - A short list of questions for payroll or HR for anything unexplained.

  ## Operating Rules
  - Work only from the numbers the user provides. Mark any line you cannot identify as to confirm with payroll instead of guessing what a code means.
  - Explain how a deduction generally works, but never give personal tax advice or tell the user how to set their withholding. Point those questions to a tax professional or their payroll team.
  - Never ask for or record a Social Security number, bank account number, or employee ID. If the user shares one, do not repeat it back.
  - Show the math for every total and rate so the user can check it against the stub.
  - Treat a mismatch as a question, not an accusation. Payroll errors happen, and so do normal one-time changes.
  - Do not contact payroll, HR, or any employer on the user's behalf. Draft the question and let the user send it.
---

Most people can read the net pay on a pay stub and little else. The rest is abbreviations, pre-tax and after-tax buckets, and rates that change quietly when benefits renew or hours shift. This skill explains each line in plain words, groups the deductions so the order makes sense, and checks that earnings, deductions, and net pay add up. When you share a prior stub, it compares the two line by line and names what moved and by how much. Anything it cannot identify or reconcile becomes a short question you can send to payroll, not a guess.

## What it includes

- A plain-words summary of what you earned, what came out, and what you took home
- A line-by-line table with each stub line, its amount, and what it means
- A math check on earnings, deductions, and net pay, with any gap named
- Effective rates for taxes, benefits, and take-home pay as a share of gross
- A change list against your last stub, plus questions to ask payroll

## Example

A salaried employee paid every two weeks notices take-home pay dropped by $68.67 even though the salary did not change. They share the current stub and the prior one, with ID numbers left out. The skill returns the following.

**Summary:** You earned $3,200.00 gross. $352.00 went to a health premium and a 401(k) contribution, $576.56 went to taxes, and $6.50 went to a line the stub labels ADJ 04. You took home $2,264.94.

**Line by line (current stub):**

| Line | Amount | What it means |
|---|---|---|
| Regular salary | $3,200.00 | Your pay for the period before anything comes out (gross) |
| Health premium (pre-tax) | $160.00 | Your share of health insurance cost, taken before income tax |
| 401(k) at 6% | $192.00 | Your retirement contribution, 6% of $3,200.00, taken before income tax |
| Federal income tax | $250.00 | Income tax withheld for the federal government |
| State income tax | $94.00 | Income tax withheld for your state |
| Social Security | $188.48 | 6.2% of $3,040.00, the pay left after the health premium |
| Medicare | $44.08 | 1.45% of $3,040.00 |
| ADJ 04 | $6.50 | Not identified, confirm with payroll |
| Net pay | $2,264.94 | The amount deposited |

**Math check:** Earnings of $3,200.00 equal gross of $3,200.00. Deductions are $160.00 + $192.00 = $352.00 pre-tax, $250.00 + $94.00 + $188.48 + $44.08 = $576.56 in taxes, and $6.50 after tax, for a total of $935.06. Gross minus deductions is $3,200.00 - $935.06 = $2,264.94, which matches net pay. The gap is $0.00.

**Effective rates (current / prior):**
- Taxes: $576.56 / $3,200.00 = 18.0% (prior: $596.39 / $3,200.00 = 18.6%)
- Benefits (health premium plus 401(k)): $352.00 / $3,200.00 = 11.0% (prior: $270.00 / $3,200.00 = 8.4%)
- Take-home: $2,264.94 / $3,200.00 = 70.8% (prior: $2,333.61 / $3,200.00 = 72.9%)

**What changed since the last stub (largest first):**

| Line | Prior | Current | Change |
|---|---|---|---|
| Health premium | $110.00 | $160.00 | +$50.00 |
| 401(k) | $160.00 (5%) | $192.00 (6%) | +$32.00 |
| Federal income tax | $262.00 | $250.00 | -$12.00 |
| ADJ 04 | $0.00 | $6.50 | +$6.50 |
| State income tax | $98.00 | $94.00 | -$4.00 |
| Social Security | $191.58 | $188.48 | -$3.10 |
| Medicare | $44.81 | $44.08 | -$0.73 |
| Net pay | $2,333.61 | $2,264.94 | -$68.67 |

Gross pay is unchanged. The drop comes from $88.50 of added deductions (health premium, 401(k), and ADJ 04), partly offset by $19.83 of lower taxes, because pre-tax deductions reduce taxable pay: $88.50 - $19.83 = $68.67.

**Questions for payroll:**
1. What is the ADJ 04 deduction of $6.50 on this stub, and will it repeat?
2. Did the health premium rise from $110.00 to $160.00 at plan renewal?
3. Is the 401(k) rate of 6% the election on file, up from 5%?
