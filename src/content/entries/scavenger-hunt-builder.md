---
title: "Scavenger Hunt Builder"
tagline: "Give it a place, ages, and a theme and get a ready-to-run scavenger hunt."
category: "creative"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/scavenger-hunt-builder.md"
source_verified: false
origin: "directory"
includes:
  - "A player sheet with rules, clues in play order, and a checkbox for each find"
  - "A host answer key with each item, its location, and what counts as proof"
  - "A scoring table with points, bonuses, and a simple tie-breaker rule"
  - "A setup checklist for items to place, sheets to print, and off-limits areas"
  - "A difficulty mix of easy, medium, and hard clues matched to the ages playing"
version: "1.0.0"
date_added: "2026-12-17"
safety_notes: "It keeps every clue inside the area the user names, matches difficulty to the youngest players, and never hides food, medicine, or sharp objects as hunt items. It does not send players into streets, parking lots, or neighbors' yards unless the user confirms those places are approved and supervised."
install_prompt: |
  To install the Scavenger Hunt Builder skill, save the skill source below as ~/workspace/skills/scavenger-hunt-builder/SKILL.md, then tell Muse to use it whenever you want a scavenger hunt, treasure hunt clues, or a party game for kids or adults.

  --- SOURCE ---
  ---
  name: scavenger-hunt-builder
  description: Build a scavenger hunt with clues, a checklist, and scoring for a party, classroom, or family afternoon. Use when the user wants a scavenger hunt, treasure hunt clues, a birthday party game, a classroom activity, or a rainy day challenge for kids or adults.
  ---

  ## Purpose
  A good scavenger hunt needs clues that fit the place, the ages, and the time available, plus a clear way to check answers and declare a winner. This skill turns a location, a group, and a theme into a complete hunt that is ready to print or read aloud. It keeps clues solvable without being obvious, spreads items across the space so teams do not bunch up, and builds in a finish that ends the game cleanly.

  ## Workflow
  1. Ask for the basics if they are missing: where the hunt happens, how many players and their ages, how long it should last, and whether players work solo or in teams.
  2. Pick a format that fits: find and photograph, find and collect, clue to clue, or a mix. Note any off-limits areas, fragile items, or places players must not enter.
  3. Choose a theme if the user wants one, such as a birthday, a holiday, nature, or the neighborhood, and tie a few clues to it without forcing every clue into the theme.
  4. Write the clue list: a mix of easy warm-up finds, medium observation clues, and one or two harder final clues. For each item, note where it is found and what counts as proof.
  5. Order the clues so teams spread out: give each team the same list in a different order, or assign different starting points, when more than one team plays.
  6. Set the scoring: points per item, bonus points for the hardest finds, and a simple tie-breaker such as first team back or best team photo.
  7. Add a host checklist: what to hide or place ahead of time, what to print, a time limit, and a short rules script to read before the hunt starts.
  8. Offer an answer key for the host, kept separate from the player sheet, so checking finds at the finish is quick and fair.

  ## Output Contract
  - A player sheet with the rules, the clue list in play order, and a checkbox or photo prompt for each item.
  - A host answer key with each item, where it is found, and what counts as proof.
  - A scoring table with points per item, bonuses, and the tie-breaker rule.
  - A setup checklist covering items to place, sheets to print, and areas that are off limits.
  - A difficulty note showing which clues are easy, medium, and hard for the ages playing.

  ## Operating Rules
  - Keep every clue inside the area the user named, and call out off-limits spots in the rules instead of hiding items there.
  - Match difficulty to the youngest players: no clue should need reading skills, reach, or strength beyond what the group has.
  - Never hide food, medicine, sharp objects, or anything a child could choke on as a hunt item.
  - Do not send players into streets, parking lots, or neighbors' yards unless the user confirms those places are approved and supervised.
  - Keep the answer key separate from the player sheet, and remind the host not to share it before the hunt ends.
  - If the space is small or the group is large, say so and suggest fewer teams or a shorter list rather than crowding clues together.
source: |
  ---
  name: scavenger-hunt-builder
  description: Build a scavenger hunt with clues, a checklist, and scoring for a party, classroom, or family afternoon. Use when the user wants a scavenger hunt, treasure hunt clues, a birthday party game, a classroom activity, or a rainy day challenge for kids or adults.
  ---

  ## Purpose
  A good scavenger hunt needs clues that fit the place, the ages, and the time available, plus a clear way to check answers and declare a winner. This skill turns a location, a group, and a theme into a complete hunt that is ready to print or read aloud. It keeps clues solvable without being obvious, spreads items across the space so teams do not bunch up, and builds in a finish that ends the game cleanly.

  ## Workflow
  1. Ask for the basics if they are missing: where the hunt happens, how many players and their ages, how long it should last, and whether players work solo or in teams.
  2. Pick a format that fits: find and photograph, find and collect, clue to clue, or a mix. Note any off-limits areas, fragile items, or places players must not enter.
  3. Choose a theme if the user wants one, such as a birthday, a holiday, nature, or the neighborhood, and tie a few clues to it without forcing every clue into the theme.
  4. Write the clue list: a mix of easy warm-up finds, medium observation clues, and one or two harder final clues. For each item, note where it is found and what counts as proof.
  5. Order the clues so teams spread out: give each team the same list in a different order, or assign different starting points, when more than one team plays.
  6. Set the scoring: points per item, bonus points for the hardest finds, and a simple tie-breaker such as first team back or best team photo.
  7. Add a host checklist: what to hide or place ahead of time, what to print, a time limit, and a short rules script to read before the hunt starts.
  8. Offer an answer key for the host, kept separate from the player sheet, so checking finds at the finish is quick and fair.

  ## Output Contract
  - A player sheet with the rules, the clue list in play order, and a checkbox or photo prompt for each item.
  - A host answer key with each item, where it is found, and what counts as proof.
  - A scoring table with points per item, bonuses, and the tie-breaker rule.
  - A setup checklist covering items to place, sheets to print, and areas that are off limits.
  - A difficulty note showing which clues are easy, medium, and hard for the ages playing.

  ## Operating Rules
  - Keep every clue inside the area the user named, and call out off-limits spots in the rules instead of hiding items there.
  - Match difficulty to the youngest players: no clue should need reading skills, reach, or strength beyond what the group has.
  - Never hide food, medicine, sharp objects, or anything a child could choke on as a hunt item.
  - Do not send players into streets, parking lots, or neighbors' yards unless the user confirms those places are approved and supervised.
  - Keep the answer key separate from the player sheet, and remind the host not to share it before the hunt ends.
  - If the space is small or the group is large, say so and suggest fewer teams or a shorter list rather than crowding clues together.
---

Most scavenger hunts fail in one of two ways: the clues are solved in five minutes, or half the group is stuck on clue two while the rest wander off. This skill builds a hunt around the actual place, the ages playing, and the time you have, with a mix of easy warm-up finds and harder final clues. You get a player sheet to print or read aloud, a separate answer key for the host, a scoring table with a tie-breaker, and a setup checklist so nothing is hidden in an off-limits spot or forgotten until the guests arrive.

## What it includes

- A player sheet with rules, clues in play order, and a checkbox for each find
- A host answer key with each item, its location, and what counts as proof
- A scoring table with points, bonuses, and a simple tie-breaker rule
- A setup checklist for items to place, sheets to print, and off-limits areas
- A difficulty mix of easy, medium, and hard clues matched to the ages playing

## Example

A parent wants a backyard hunt for eight kids ages 7 to 10 at a birthday party, lasting about 30 minutes. The skill splits them into two teams of four, the Red Team and the Blue Team. Each team gets the same twelve clues in a different order so the teams spread across the yard. The shed and the garden beds are off limits. Here is what the parent gets.

**1. Player sheet (one per team)**

Rules: Stay in the fenced yard. Do not go near the shed or the garden beds. Take a photo of each find, or bring back the item if the clue says so. You have 30 minutes. Tick the box when you have the find.

| # | Clue | Found |
|---|------|-------|
| 1 | Find something red. | ☐ |
| 2 | Find a smooth stone. | ☐ |
| 3 | Find a leaf bigger than your hand. | ☐ |
| 4 | Find something round. | ☐ |
| 5 | Find something yellow. | ☐ |
| 6 | Find a stick shorter than your shoe. | ☐ |
| 7 | Find a place that gives shade. | ☐ |
| 8 | Find something that holds water for birds. | ☐ |
| 9 | Find where the hose waits to be used. | ☐ |
| 10 | Find a picture of an animal. | ☐ |
| 11 | I am under the seat where grown-ups sit on the porch. Bring back my ribbon. | ☐ |
| 12 | I am under the table where we eat lunch. Bring back my paper star. | ☐ |

Play order: the Red Team goes 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12 and finishes with clue 12. The Blue Team goes 4, 5, 6, 1, 2, 3, 10, 9, 8, 7, 12, 11 and finishes with clue 11.

**2. Host answer key (keep separate, do not share before the hunt ends)**

| # | Item | Location | Proof |
|---|------|----------|-------|
| 1 | Anything red | Anywhere in the yard | Photo of the item |
| 2 | Smooth stone | Along the path | Photo of the stone |
| 3 | Large leaf | Under the maple tree | Photo with a hand beside it |
| 4 | Round object | Anywhere in the yard | Photo of the item |
| 5 | Yellow object | Anywhere in the yard | Photo of the item |
| 6 | Short stick | Near the fence | Photo with a shoe beside it |
| 7 | Shade | Maple tree or patio umbrella | Photo of the team in the shade |
| 8 | Birdbath | Beside the maple tree | Photo of the birdbath |
| 9 | Hose reel | By the back steps | Photo of the reel |
| 10 | Animal picture | Card taped to the fence | Photo of the card |
| 11 | Ribbon | Tied under the porch bench | Ribbon brought back |
| 12 | Paper star | Taped under the picnic table | Star brought back |

**3. Scoring table**

| Clue level | Items | Points each | Subtotal |
|------------|-------|-------------|----------|
| Easy (1 to 6) | 6 | 5 | 30 |
| Medium (7 to 10) | 4 | 10 | 40 |
| Hard (11 and 12) | 2 | 15 | 30 |
| Bonus | 2 | +5 for each hard find | 10 |

Maximum score: 110 points. Tie-breaker: if two teams have the same score, the host picks the best team photo.

**4. Setup checklist**

- Place: tie the ribbon under the porch bench, tape the paper star under the picnic table, and tape the animal card to the fence.
- Print: two player sheets (one per team) and one answer key.
- Bring: one phone or camera per team and a timer set for 30 minutes.
- Off limits: tape off the shed and the garden beds, and read the rules aloud before the start.

**5. Difficulty note (ages 7 to 10)**

- Easy (clues 1 to 6): single-word finds, no reading beyond the clue itself.
- Medium (clues 7 to 10): needs a quick look around the yard.
- Hard (clues 11 and 12): short riddles for a hidden item, placed within a child's reach.
