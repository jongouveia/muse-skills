---
title: "Price Match Checker"
tagline: "Give it a receipt and a lower price and get a price match request ready to send."
category: "shopping"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/price-match-checker.md"
source_verified: false
origin: "directory"
includes:
  - "An eligibility verdict with each policy check marked pass, fail, or unclear"
  - "The refund math: price paid, lower price, difference, and tax adjustment"
  - "A proof checklist covering receipt, lower price evidence, and payment method"
  - "A ready to send request draft for chat, email, or the service desk"
  - "The filing deadline under the store policy, with a reminder date before it"
version: "1.0.0"
date_added: "2026-12-18"
safety_notes: "It never invents a store policy, never promises a refund, and marks eligibility unclear when the policy cannot be confirmed. It compares the exact item only, flags common exclusions such as clearance and marketplace seller prices, and reminds the user to keep receipt and order numbers out of public posts."
install_prompt: |
  To install the Price Match Checker skill, save the skill source below as ~/workspace/skills/price-match-checker/SKILL.md, then tell Muse to use it whenever something you bought drops in price or shows up cheaper at another store.

  --- SOURCE ---
  ---
  name: price-match-checker
  description: Check whether a recent purchase qualifies for a price match or price adjustment, and draft the request. Use when the user bought something that dropped in price, found it cheaper at another store, wants a price adjustment, or asks whether a retailer will match a competitor price.
  ---

  ## Purpose
  Many stores will refund the difference when an item drops in price soon after purchase, or match a competitor price, but each store sets its own window, exclusions, and proof rules. This skill takes a receipt and a lower price, checks the purchase against the store policy the user provides or finds, works out the amount at stake, and drafts a short request the user can send or read at the service desk. It keeps the deadline front and center, because a valid claim filed a day late is usually worth nothing.

  ## Workflow
  1. Collect the purchase facts: store, item name and model or SKU, purchase date, price paid, and whether it was bought in store or online. Ask for the receipt details if they are missing.
  2. Collect the lower price: the new price, where it was seen, the date, and whether it is the same store, a competitor, or a coupon or sale price. Note shipping, membership, and clearance conditions that could change the comparison.
  3. Find the store policy: ask the user for the policy text or a link if they have it, and read the window in days, which prices qualify, and which items or sale types are excluded.
  4. Check eligibility line by line: days since purchase against the window, exact item match, price type, and any exclusion that applies. Mark each check pass, fail, or unclear, with the policy line behind it.
  5. Do the math: price paid minus lower price, plus any tax difference the store refunds, and state the total amount to ask for. Show the subtraction so the user can verify it.
  6. List the proof to gather: receipt or order number, a screenshot or link for the lower price with the date visible, and the payment method used, since refunds usually go back to it.
  7. Draft the request: a short message or counter script with the item, dates, both prices, the policy window, and the refund amount, written so the user can paste it into chat, email, or read it in store.
  8. Set the deadline: the last day to file under the policy, and a reminder date a few days before it, so the claim is not lost to a busy week.

  ## Output Contract
  - An eligibility verdict: qualifies, does not qualify, or unclear, with each policy check marked pass, fail, or unclear.
  - The math: price paid, lower price, difference, tax adjustment if any, and the total refund to request.
  - A proof checklist: receipt or order number, lower price evidence with date, and payment method, with missing items named.
  - A ready to send request draft for chat, email, or the service desk, with dates, prices, and policy window included.
  - The filing deadline and a reminder date before it, so the window does not close unnoticed.

  ## Operating Rules
  - Never invent a store policy: if the policy text is not provided or found, say so, mark eligibility unclear, and list what to confirm with the store.
  - Compare the exact item only: same model, size, color, and bundle. If the lower price is a different variant, say so plainly instead of drafting a claim that will be refused.
  - Count the window from the date the policy names, such as purchase date or delivery date, and show the day count.
  - Flag exclusions that commonly apply, such as clearance, doorbuster, membership only, and marketplace seller prices, when the policy mentions them.
  - Do not promise the refund: the store decides, and the draft asks rather than demands.
  - Keep receipt numbers, order numbers, and payment details in the draft only where the store needs them, and remind the user not to post them in public places.
source: |
  ---
  name: price-match-checker
  description: Check whether a recent purchase qualifies for a price match or price adjustment, and draft the request. Use when the user bought something that dropped in price, found it cheaper at another store, wants a price adjustment, or asks whether a retailer will match a competitor price.
  ---

  ## Purpose
  Many stores will refund the difference when an item drops in price soon after purchase, or match a competitor price, but each store sets its own window, exclusions, and proof rules. This skill takes a receipt and a lower price, checks the purchase against the store policy the user provides or finds, works out the amount at stake, and drafts a short request the user can send or read at the service desk. It keeps the deadline front and center, because a valid claim filed a day late is usually worth nothing.

  ## Workflow
  1. Collect the purchase facts: store, item name and model or SKU, purchase date, price paid, and whether it was bought in store or online. Ask for the receipt details if they are missing.
  2. Collect the lower price: the new price, where it was seen, the date, and whether it is the same store, a competitor, or a coupon or sale price. Note shipping, membership, and clearance conditions that could change the comparison.
  3. Find the store policy: ask the user for the policy text or a link if they have it, and read the window in days, which prices qualify, and which items or sale types are excluded.
  4. Check eligibility line by line: days since purchase against the window, exact item match, price type, and any exclusion that applies. Mark each check pass, fail, or unclear, with the policy line behind it.
  5. Do the math: price paid minus lower price, plus any tax difference the store refunds, and state the total amount to ask for. Show the subtraction so the user can verify it.
  6. List the proof to gather: receipt or order number, a screenshot or link for the lower price with the date visible, and the payment method used, since refunds usually go back to it.
  7. Draft the request: a short message or counter script with the item, dates, both prices, the policy window, and the refund amount, written so the user can paste it into chat, email, or read it in store.
  8. Set the deadline: the last day to file under the policy, and a reminder date a few days before it, so the claim is not lost to a busy week.

  ## Output Contract
  - An eligibility verdict: qualifies, does not qualify, or unclear, with each policy check marked pass, fail, or unclear.
  - The math: price paid, lower price, difference, tax adjustment if any, and the total refund to request.
  - A proof checklist: receipt or order number, lower price evidence with date, and payment method, with missing items named.
  - A ready to send request draft for chat, email, or the service desk, with dates, prices, and policy window included.
  - The filing deadline and a reminder date before it, so the window does not close unnoticed.

  ## Operating Rules
  - Never invent a store policy: if the policy text is not provided or found, say so, mark eligibility unclear, and list what to confirm with the store.
  - Compare the exact item only: same model, size, color, and bundle. If the lower price is a different variant, say so plainly instead of drafting a claim that will be refused.
  - Count the window from the date the policy names, such as purchase date or delivery date, and show the day count.
  - Flag exclusions that commonly apply, such as clearance, doorbuster, membership only, and marketplace seller prices, when the policy mentions them.
  - Do not promise the refund: the store decides, and the draft asks rather than demands.
  - Keep receipt numbers, order numbers, and payment details in the draft only where the store needs them, and remind the user not to post them in public places.
---

A price drop a week after you buy something stings, and many stores will refund the difference if you ask inside their window. The catch is that every store writes its own rules: how many days you have, whether a competitor price counts, and which sale types are excluded. This skill takes your receipt and the lower price, checks the purchase against the store policy line by line, does the refund math in the open, and drafts a short request you can paste into a chat or read at the service desk before the window closes.

## What it includes

- An eligibility verdict with each policy check marked pass, fail, or unclear
- The refund math: price paid, lower price, difference, and tax adjustment
- A proof checklist covering receipt, lower price evidence, and payment method
- A ready to send request draft for chat, email, or the service desk
- The filing deadline under the store policy, with a reminder date before it

## Example

A shopper buys a coffee maker for $129 on December 2, then sees the same model on sale at the same store for $99 on December 14. The skill reads the store policy the shopper pastes in, which allows price adjustments within 14 days, counts 12 days since purchase, and marks the claim as qualifying with a $30 difference plus the tax on that difference. It lists the proof to bring, the receipt and a dated screenshot of the sale price, drafts a two sentence request naming the item, both prices, and the policy window, and sets the filing deadline at December 16 with a reminder the day before.
