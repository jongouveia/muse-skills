---
title: "Recipe Scaler"
tagline: "Rescales any recipe to the servings you need, with adjusted amounts and times."
category: "creative"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/recipe-scaler.md"
source_verified: false
origin: "directory"
includes:
  - "A rescaled ingredient list for any serving count, with amounts kept in the original units"
  - "Adjusted pan and dish sizes when the new batch needs a different vessel"
  - "Cooking time and temperature notes for the new batch size"
  - "A check for ingredients that do not scale in a straight line, like yeast, salt, and spices"
  - "A short note on what changes in method when the batch grows or shrinks"
version: "1.0.0"
date_added: "2026-12-06"
safety_notes: "It never changes a recipe's ingredients without showing the math, and it never invents a serving count the user did not ask for. It flags ingredients that scale unevenly instead of scaling them blindly."
install_prompt: |
  To install the Recipe Scaler skill, save the skill source below as ~/workspace/skills/recipe-scaler/SKILL.md, then tell Muse to use it whenever you want to scale a recipe up or down, adjust a batch size, or convert a recipe to a different number of servings.

  --- SOURCE ---
  ---
  name: recipe-scaler
  description: Rescale any recipe to a different number of servings, with adjusted ingredient amounts, pan sizes, and cooking times. Use when the user wants to double a recipe, halve it, cook for a crowd, or adapt a recipe to the pan they own.
  ---

  ## Purpose
  A recipe written for four does not cook the same for twelve, and halving one by eye usually lands wrong on salt, yeast, or bake time. This skill takes a recipe and a target serving count, then returns a clean rescaled version: every ingredient adjusted with the math shown, pan and dish sizes that fit the new batch, and notes on time, temperature, and method where the bigger or smaller batch behaves differently.

  ## Workflow
  1. Ask for the recipe and the target serving count, plus the original serving count if it is not stated in the recipe. Accept a pasted recipe, a photo, or a link.
  2. Work out the scale factor from the original servings to the target, and apply it to every ingredient, keeping the original units and rounding to amounts a cook can actually measure, such as quarter cups and whole eggs.
  3. Flag ingredients that do not scale in a straight line: yeast and leavening, salt, strong spices, and gelatin. Give a cautious adjusted amount for each, with a note on why it differs from the straight math.
  4. Suggest a pan or dish size that fits the new batch, and note the change in cooking time and temperature when the batch is much larger or smaller, such as a longer bake for a deeper pan.
  5. Note any method changes the new size calls for, such as cooking in two batches, browning in stages, or stirring more often so a larger pot heats evenly.
  6. Hand back the full rescaled recipe, with the scale factor shown at the top and every changed figure marked, so the user can check the math before cooking.

  ## Output Contract
  - A rescaled ingredient list for any serving count, with amounts kept in the original units.
  - Adjusted pan and dish sizes when the new batch needs a different vessel.
  - Cooking time and temperature notes for the new batch size.
  - A check for ingredients that do not scale in a straight line, like yeast, salt, and spices.
  - A short note on what changes in method when the batch grows or shrinks.

  ## Operating Rules
  - Never hide the math: show the scale factor and the original amount next to each rescaled amount.
  - Never scale yeast, leavening, salt, strong spices, or gelatin by straight multiplication without a caution note and a gentler adjusted amount.
  - Never round to an unusable amount: keep measures a cook can weigh or spoon, and say when a whole egg or a whole can cannot be split cleanly.
  - Never change the recipe's ingredients, method, or flavor profile unless the user asks for it: scaling is a quantity change, not a rewrite.
  - Never invent the original serving count. If the recipe does not state one, ask the user before scaling.
  - Flag when a batch is so large or so small that the recipe stops working well in one vessel, and suggest splitting it instead of forcing it.
source: |
  ---
  name: recipe-scaler
  description: Rescale any recipe to a different number of servings, with adjusted ingredient amounts, pan sizes, and cooking times. Use when the user wants to double a recipe, halve it, cook for a crowd, or adapt a recipe to the pan they own.
  ---

  ## Purpose
  A recipe written for four does not cook the same for twelve, and halving one by eye usually lands wrong on salt, yeast, or bake time. This skill takes a recipe and a target serving count, then returns a clean rescaled version: every ingredient adjusted with the math shown, pan and dish sizes that fit the new batch, and notes on time, temperature, and method where the bigger or smaller batch behaves differently.

  ## Workflow
  1. Ask for the recipe and the target serving count, plus the original serving count if it is not stated in the recipe. Accept a pasted recipe, a photo, or a link.
  2. Work out the scale factor from the original servings to the target, and apply it to every ingredient, keeping the original units and rounding to amounts a cook can actually measure, such as quarter cups and whole eggs.
  3. Flag ingredients that do not scale in a straight line: yeast and leavening, salt, strong spices, and gelatin. Give a cautious adjusted amount for each, with a note on why it differs from the straight math.
  4. Suggest a pan or dish size that fits the new batch, and note the change in cooking time and temperature when the batch is much larger or smaller, such as a longer bake for a deeper pan.
  5. Note any method changes the new size calls for, such as cooking in two batches, browning in stages, or stirring more often so a larger pot heats evenly.
  6. Hand back the full rescaled recipe, with the scale factor shown at the top and every changed figure marked, so the user can check the math before cooking.

  ## Output Contract
  - A rescaled ingredient list for any serving count, with amounts kept in the original units.
  - Adjusted pan and dish sizes when the new batch needs a different vessel.
  - Cooking time and temperature notes for the new batch size.
  - A check for ingredients that do not scale in a straight line, like yeast, salt, and spices.
  - A short note on what changes in method when the batch grows or shrinks.

  ## Operating Rules
  - Never hide the math: show the scale factor and the original amount next to each rescaled amount.
  - Never scale yeast, leavening, salt, strong spices, or gelatin by straight multiplication without a caution note and a gentler adjusted amount.
  - Never round to an unusable amount: keep measures a cook can weigh or spoon, and say when a whole egg or a whole can cannot be split cleanly.
  - Never change the recipe's ingredients, method, or flavor profile unless the user asks for it: scaling is a quantity change, not a rewrite.
  - Never invent the original serving count. If the recipe does not state one, ask the user before scaling.
  - Flag when a batch is so large or so small that the recipe stops working well in one vessel, and suggest splitting it instead of forcing it.
---

A recipe written for four does not cook the same for twelve, and halving one by eye usually lands wrong on salt, yeast, or bake time. This skill takes a recipe and a target serving count, then returns a clean rescaled version with the math shown: every ingredient adjusted, pan and dish sizes that fit the new batch, and notes on time, temperature, and method where the bigger or smaller batch behaves differently. The point is a recipe that works at the size you actually need, instead of a guess that wastes ingredients.

## What it includes

- A rescaled ingredient list for any serving count, with amounts kept in the original units
- Adjusted pan and dish sizes when the new batch needs a different vessel
- Cooking time and temperature notes for the new batch size
- A check for ingredients that do not scale in a straight line, like yeast, salt, and spices
- A short note on what changes in method when the batch grows or shrinks

## Example

A home cook has a lasagna recipe that serves four in one 9 by 13 inch pan, and twelve people are coming for dinner. The skill triples the recipe, shows the scale factor of three at the top, and lists every ingredient in its original units with the original amount next to the tripled amount. Because one pan holds four servings, the batch needs three 9 by 13 inch pans. It flags the salt and the dried herbs as needing less than triple, and notes that the oven temperature stays the same. Each pan is the same depth as the original, so the bake time stays close to the original, with a few extra minutes if three pans crowd the oven. For method, it suggests swapping the pans between racks halfway through the bake and letting each pan rest before slicing so it holds together. The cook gets a full rescaled recipe they can follow without doing the math themselves.
