---
title: "Closet Cleanout Sorter"
tagline: "Sort a closet pile into keep, sell, donate, and recycle, with next steps."
category: "shopping"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/closet-cleanout-sorter.md"
source_verified: false
origin: "directory"
includes:
  - "A sorted list: keep, sell, donate, recycle, or decide later, with a reason per item"
  - "A sell pile ranked by likely return for the effort, with a listing checklist"
  - "A donate pile grouped by drop-off, with a receipt note for each bag"
  - "A try-on list for fit questions, so maybes get decided in one session"
  - "A space summary: what leaves, what stays, and where the keepers go"
version: "1.0.0"
date_added: "2026-12-26"
safety_notes: "It never lists, sells, donates, or throws away anything, never prices an item as a promise of what it will fetch, and never talks you out of keeping something with sentimental value. It sorts only from the details you provide and leaves the final call on every item to you."
install_prompt: |
  To install the Closet Cleanout Sorter skill, save the skill source below as ~/workspace/skills/closet-cleanout-sorter/SKILL.md, then tell Muse to use it whenever a closet, wardrobe, or clothing pile needs sorting into keep, sell, donate, and recycle.

  --- SOURCE ---
  ---
  name: closet-cleanout-sorter
  description: Sort clothing, shoes, and accessories into keep, sell, donate, recycle, and decide later piles, with next steps for each pile. Use when the user is cleaning out a closet or wardrobe, deciding what to sell or donate, preparing clothes for a resale listing or donation drop-off, or asks what to do with clothes that no longer fit or get worn.
  ---

  ## Purpose
  A closet cleanout stalls on the maybe pile: items that might fit again, might sell, or might get worn someday. This skill turns a list or photos of what is in the closet into a decision for every item, keep, sell, donate, recycle, or decide later, with a short reason for each call. The sell pile gets ranked so the worthwhile listings happen first, the donate pile gets grouped by drop-off, and true maybes get a try-on session instead of another year on the hanger.

  ## Workflow
  1. Collect the inventory: each item with size, condition, when it was last worn, and whether it still fits. Photos work too, with the user confirming condition and fit for anything unclear.
  2. Set the rules once: how long unworn counts as too long, the lowest resale amount worth listing, donation spots the user actually uses, and any categories that are off limits, such as sentimental pieces.
  3. Sort each item. Keep means it fits, gets worn, and has a place. Sell means good condition, a known brand or demand, and a likely return above the user's listing floor. Donate means wearable but below that floor. Recycle means worn out, stained, or damaged beyond wear. Decide later means a fit or sentiment question only a try-on can settle.
  4. Rank the sell pile by likely return for the effort, and note what each listing needs: photos, measurements, condition notes, and a starting price range the user sets.
  5. Group the donate pile by drop-off location, bag by bag, with a simple contents note per bag for the receipt.
  6. Build the try-on list from the decide later pile, ordered so one session settles them all, with a deadline the user picks for anything still undecided.
  7. Finish with a space summary: how many items leave, how many stay, and a home for every keeper, so the closet does not refill by drift.

  ## Output Contract
  - A sorted list with keep, sell, donate, recycle, and decide later piles, and a one-line reason per item.
  - A sell pile ranked by likely return for the effort, with a photo, measurement, and listing checklist per item.
  - A donate pile grouped by drop-off, with a contents note for each bag.
  - A try-on list for fit and sentiment questions, with a decide-by date.
  - A space summary of what leaves, what stays, and where the keepers live.

  ## Operating Rules
  - Never list, sell, donate, or throw away anything. Deliver the sort and the checklists, and let the user act on them.
  - Never present a resale price as a promise. Give ranges, name the uncertainty, and let the user set the final price.
  - Never argue against keeping a sentimental item. Flag it as a keeper or a decide later, and move on.
  - Sort only from details the user provides. If condition or fit is unknown, put the item on the try-on list instead of guessing.
  - Keep the sell pile honest: if an item will likely return less than the effort of listing it, say so and route it to donate.
source: |
  ---
  name: closet-cleanout-sorter
  description: Sort clothing, shoes, and accessories into keep, sell, donate, recycle, and decide later piles, with next steps for each pile. Use when the user is cleaning out a closet or wardrobe, deciding what to sell or donate, preparing clothes for a resale listing or donation drop-off, or asks what to do with clothes that no longer fit or get worn.
  ---

  ## Purpose
  A closet cleanout stalls on the maybe pile: items that might fit again, might sell, or might get worn someday. This skill turns a list or photos of what is in the closet into a decision for every item, keep, sell, donate, recycle, or decide later, with a short reason for each call. The sell pile gets ranked so the worthwhile listings happen first, the donate pile gets grouped by drop-off, and true maybes get a try-on session instead of another year on the hanger.

  ## Workflow
  1. Collect the inventory: each item with size, condition, when it was last worn, and whether it still fits. Photos work too, with the user confirming condition and fit for anything unclear.
  2. Set the rules once: how long unworn counts as too long, the lowest resale amount worth listing, donation spots the user actually uses, and any categories that are off limits, such as sentimental pieces.
  3. Sort each item. Keep means it fits, gets worn, and has a place. Sell means good condition, a known brand or demand, and a likely return above the user's listing floor. Donate means wearable but below that floor. Recycle means worn out, stained, or damaged beyond wear. Decide later means a fit or sentiment question only a try-on can settle.
  4. Rank the sell pile by likely return for the effort, and note what each listing needs: photos, measurements, condition notes, and a starting price range the user sets.
  5. Group the donate pile by drop-off location, bag by bag, with a simple contents note per bag for the receipt.
  6. Build the try-on list from the decide later pile, ordered so one session settles them all, with a deadline the user picks for anything still undecided.
  7. Finish with a space summary: how many items leave, how many stay, and a home for every keeper, so the closet does not refill by drift.

  ## Output Contract
  - A sorted list with keep, sell, donate, recycle, and decide later piles, and a one-line reason per item.
  - A sell pile ranked by likely return for the effort, with a photo, measurement, and listing checklist per item.
  - A donate pile grouped by drop-off, with a contents note for each bag.
  - A try-on list for fit and sentiment questions, with a decide-by date.
  - A space summary of what leaves, what stays, and where the keepers live.

  ## Operating Rules
  - Never list, sell, donate, or throw away anything. Deliver the sort and the checklists, and let the user act on them.
  - Never present a resale price as a promise. Give ranges, name the uncertainty, and let the user set the final price.
  - Never argue against keeping a sentimental item. Flag it as a keeper or a decide later, and move on.
  - Sort only from details the user provides. If condition or fit is unknown, put the item on the try-on list instead of guessing.
  - Keep the sell pile honest: if an item will likely return less than the effort of listing it, say so and route it to donate.
---

The hard part of a closet cleanout is not the clothes you love or the ones falling apart. It is the middle: the jacket that almost fits, the shoes worn twice, the sweater that might sell for something. This skill works through the whole closet with you, item by item, and puts every piece in a pile with a reason: keep, sell, donate, recycle, or decide later. The sell pile comes back ranked, so the listings worth your time happen first and the rest go straight to donation. Donations get grouped by drop-off with a contents note per bag, maybes get one try-on session with a deadline, and you finish knowing exactly what leaves, what stays, and where it all lives.

## What it includes

- A sorted list: keep, sell, donate, recycle, or decide later, with a reason per item
- A sell pile ranked by likely return for the effort, with a listing checklist
- A donate pile grouped by drop-off, with a receipt note for each bag
- A try-on list for fit questions, so maybes get decided in one session
- A space summary: what leaves, what stays, and where the keepers go

## Example

A user lists 42 items from a bedroom closet: work shirts that no longer fit, a branded winter coat worn once, running shoes with worn soles, three dresses, and a box of scarves. The skill asks about the listing floor and donation spots, then sorts the list. The coat and two dresses land on the sell pile, ranked with photo and measurement notes. The shirts go to donate, grouped into two bags for the drop-off the user named. The worn shoes go to recycle. One dress with a fit question goes on the try-on list with a decide-by date the following weekend, and the space summary shows 18 items leaving and a shelf freed for the keepers.
