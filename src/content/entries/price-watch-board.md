---
title: "Price Watch Board"
tagline: "Items you want on one board: target price, current price, and last check."
category: "shopping"
type: "space"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/price-watch-board.md"
source_verified: true
origin: "directory"
includes:
  - "A card for each watched item"
  - "At target and closest views"
  - "Price history with stock status"
version: "1.0.0"
date_added: "2026-12-19"
safety_notes: "The Space never buys an item or adds it to a cart, never contacts a store or seller, and shares no watch list detail outside the Space."
install_prompt: |
  Build a Space named "Price Watch Board". Its full spec is below. Build the sections, fields, and views the spec names. Ask me before you connect any app. Confirm when the Space is in my sidebar.

  --- SOURCE ---
  # Price Watch Board
  ## Purpose
  Keep every item you are waiting to buy on one board: the target price you will pay, the current price, and when it was last checked, so a drop to your price is easy to spot.
  ## Layout
  - Watch cards: one card per item with name, store, target price, current price, the gap between them, and the date last checked.
  - Each item holds: name, store, link or note on where it sells, target price, current price, date last checked, stock status (in stock, out of stock, unknown), and a notes field.
  - At target view: items whose current price is at or below the target, sorted by the size of the drop under target.
  - Closest view: items still above target, sorted by how close the current price is to the target.
  - Price history: dated price checks per item with price and stock status, newest first, with a filter by item. Adding a check updates the current price and last checked date.
  - Counts row: items watched, items at target, and items out of stock.
  - Add and edit forms for items and price checks. An item can be marked bought or dropped, which moves it off the active board.
  ## Updates
  None. Manual edits only.
  ## Connections
  None.
  ## Rules
  - Never buys an item, adds it to a cart, or checks out.
  - Never contacts a store or seller, and never posts or shares the watch list.
  - Quotes prices and dates as entered; never guesses a current price or a stock status.
  - Flags an item at target only from a price the user entered, with its check date shown.
  - Keeps the watch list inside the Space; nothing is posted or shared.
source: |
  # Price Watch Board
  ## Purpose
  Keep every item you are waiting to buy on one board: the target price you will pay, the current price, and when it was last checked, so a drop to your price is easy to spot.
  ## Layout
  - Watch cards: one card per item with name, store, target price, current price, the gap between them, and the date last checked.
  - Each item holds: name, store, link or note on where it sells, target price, current price, date last checked, stock status (in stock, out of stock, unknown), and a notes field.
  - At target view: items whose current price is at or below the target, sorted by the size of the drop under target.
  - Closest view: items still above target, sorted by how close the current price is to the target.
  - Price history: dated price checks per item with price and stock status, newest first, with a filter by item. Adding a check updates the current price and last checked date.
  - Counts row: items watched, items at target, and items out of stock.
  - Add and edit forms for items and price checks. An item can be marked bought or dropped, which moves it off the active board.
  ## Updates
  None. Manual edits only.
  ## Connections
  None.
  ## Rules
  - Never buys an item, adds it to a cart, or checks out.
  - Never contacts a store or seller, and never posts or shares the watch list.
  - Quotes prices and dates as entered; never guesses a current price or a stock status.
  - Flags an item at target only from a price the user entered, with its check date shown.
  - Keeps the watch list inside the Space; nothing is posted or shared.
---

This Space is a price watch board in Muse: one card for each item you want, the target price you are willing to pay, the current price, and the date you last checked. Instead of a browser full of open tabs you mean to revisit, the board holds the whole watch list in your sidebar and shows which items have reached your price.

You add an item with its store, target price, and current price, then log a new price check whenever you look again. Each check lands in the price history for that item, so a slow slide toward your target reads as a trend rather than a guess. The at target view pulls out every item at or below its target, the closest view ranks the rest by how near they are, and stock status sits on each card for the items that sell out between sales. Marking an item bought or dropped clears it off the active board.

It pairs with the price-drop-watcher skill, which checks prices on items you name in chat, and the restock-alert skill, which watches for an out of stock item to return, so a price either one finds can land on this board.

## What it includes

- A card for each item with target price, current price, gap, and last check date
- At target and closest views, so the next buy is obvious
- Price history per item with stock status on every check

## Example

Five items sit on the board. A stand mixer last checked Tuesday is $229 against a $230 target, so it tops the at target view, while a monitor at $319 is still $40 over its target and leads the closest view. A third item is marked out of stock, with its last in stock price kept in the history.
