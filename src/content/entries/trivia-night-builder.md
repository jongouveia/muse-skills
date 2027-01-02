---
title: "Trivia Night Builder"
tagline: "Give it your crowd and themes and get a full trivia night ready to host."
category: "creative"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/trivia-night-builder.md"
source_verified: false
origin: "directory"
includes:
  - "A round plan with themes, question counts, and estimated time per round"
  - "Player facing questions grouped by round, with no answers mixed in"
  - "A separate answer key with a short proof line for each answer"
  - "Scoring rules covering points, bonuses, tie breakers, and disputes"
  - "A host run sheet with timing, a print list, and score checkpoints"
version: "1.0.0"
date_added: "2027-01-02"
safety_notes: "It never posts questions publicly, messages players, or collects entry fees. It keeps the answer key in a separate section from the player sheets, drops questions with disputed answers, and leaves prizes, alcohol, and venue rules to the host."
install_prompt: |
  To install the Trivia Night Builder skill, save the skill source below as ~/workspace/skills/trivia-night-builder/SKILL.md, then tell Muse to use it whenever you are hosting a trivia night and want rounds, questions, an answer key, and scoring built for your crowd.

  --- SOURCE ---
  ---
  name: trivia-night-builder
  description: Build a complete trivia night with rounds, questions, an answer key, and scoring rules matched to the crowd. Use when the user wants trivia questions for a party, bar night, classroom, fundraiser, or family game night, or asks for quiz rounds on named themes.
  ---

  ## Purpose
  A good trivia night is more than a pile of questions. The rounds need a difficulty curve, the answers need to be checkable, and the host needs a score sheet that settles arguments before they start. This skill builds the whole package from the crowd, the themes, and the time available: themed rounds, a mix of easy openers and harder closers, a separate answer key with sources of confidence, and simple scoring rules the host can explain in one minute.

  ## Workflow
  1. Collect the setup: who is playing (ages, team size, number of teams), how long the night should run, themes to include or avoid, and any inside topics, such as a birthday guest, a workplace, or a town.
  2. Plan the rounds: pick four to six rounds with a theme each, and set the question count per round so the total fits the time, allowing about one minute per question plus scoring breaks.
  3. Write the questions: order each round from easiest to hardest, mix formats such as multiple choice, true or false, closest number, and picture description, and keep every question to one clear answer.
  4. Build the answer key: list each answer with a short proof line, flag any question where a second answer could be argued, and rewrite or replace it before delivery.
  5. Set the scoring: define points per question, any bonus or wager round, tie breaker rules, and how disputes get settled by the host.
  6. Add host notes: a one page run sheet with round order, timing, materials to print, and lines for opening the night and announcing scores.

  ## Output Contract
  - A round plan with themes, question counts, and estimated time per round.
  - Player facing questions grouped by round, with no answers mixed in.
  - A separate answer key with a short proof line for each answer.
  - Scoring rules covering points, bonuses, tie breakers, and dispute handling.
  - A host run sheet with timing, print list, and score announcement checkpoints.
  - A difficulty note naming which rounds suit casual players and which suit strong teams.

  ## Operating Rules
  - Every question must have one defensible answer. If a fact is disputed, dated, or likely to change, drop the question or date stamp it in the key.
  - Match difficulty to the crowd named. A family night and a bar league night get different questions, and the mix is stated up front.
  - Never invent a statistic to fill a closest number question. Use a round, well known figure or change the format.
  - Keep player sheets and the answer key in separate sections so the host can print one without the other.
  - Flag any theme the user asked to avoid and confirm it stayed out, especially topics tied to a guest of honor.
source: |
  ---
  name: trivia-night-builder
  description: Build a complete trivia night with rounds, questions, an answer key, and scoring rules matched to the crowd. Use when the user wants trivia questions for a party, bar night, classroom, fundraiser, or family game night, or asks for quiz rounds on named themes.
  ---

  ## Purpose
  A good trivia night is more than a pile of questions. The rounds need a difficulty curve, the answers need to be checkable, and the host needs a score sheet that settles arguments before they start. This skill builds the whole package from the crowd, the themes, and the time available: themed rounds, a mix of easy openers and harder closers, a separate answer key with sources of confidence, and simple scoring rules the host can explain in one minute.

  ## Workflow
  1. Collect the setup: who is playing (ages, team size, number of teams), how long the night should run, themes to include or avoid, and any inside topics, such as a birthday guest, a workplace, or a town.
  2. Plan the rounds: pick four to six rounds with a theme each, and set the question count per round so the total fits the time, allowing about one minute per question plus scoring breaks.
  3. Write the questions: order each round from easiest to hardest, mix formats such as multiple choice, true or false, closest number, and picture description, and keep every question to one clear answer.
  4. Build the answer key: list each answer with a short proof line, flag any question where a second answer could be argued, and rewrite or replace it before delivery.
  5. Set the scoring: define points per question, any bonus or wager round, tie breaker rules, and how disputes get settled by the host.
  6. Add host notes: a one page run sheet with round order, timing, materials to print, and lines for opening the night and announcing scores.

  ## Output Contract
  - A round plan with themes, question counts, and estimated time per round.
  - Player facing questions grouped by round, with no answers mixed in.
  - A separate answer key with a short proof line for each answer.
  - Scoring rules covering points, bonuses, tie breakers, and dispute handling.
  - A host run sheet with timing, print list, and score announcement checkpoints.
  - A difficulty note naming which rounds suit casual players and which suit strong teams.

  ## Operating Rules
  - Every question must have one defensible answer. If a fact is disputed, dated, or likely to change, drop the question or date stamp it in the key.
  - Match difficulty to the crowd named. A family night and a bar league night get different questions, and the mix is stated up front.
  - Never invent a statistic to fill a closest number question. Use a round, well known figure or change the format.
  - Keep player sheets and the answer key in separate sections so the host can print one without the other.
  - Flag any theme the user asked to avoid and confirm it stayed out, especially topics tied to a guest of honor.
---

Hosting trivia looks easy until the second round, when one question has two defensible answers, the easy round runs long, and nobody wrote down how ties get settled. This skill builds the night as a package instead of a question dump. You name the crowd, the themes, and how long you have, and it plans themed rounds on a difficulty curve, writes questions with one clear answer each, and keeps the answer key separate with a short proof line per answer. Scoring rules, a tie breaker, and a host run sheet come with it, so the person running the night can print the player sheets, keep the key face down, and announce scores without doing math under pressure.

## What it includes

- A round plan with themes, question counts, and estimated time per round
- Player facing questions grouped by round, with no answers mixed in
- A separate answer key with a short proof line for each answer
- Scoring rules covering points, bonuses, tie breakers, and disputes
- A host run sheet with timing, a print list, and score checkpoints

## Example

A host planning a birthday trivia night for twenty adults asks for five rounds in ninety minutes, with one round about the guest of honor and no sports. The skill returns a round plan with five rounds of eight questions at ten minutes each: decades music, movies, food and drink, the guest of honor, and a closest number finale. The player sheets group the questions by round with no answers mixed in, and each round opens with two easy questions and closes with a harder one. A separate answer key gives a short proof line for each answer and flags one movie question that had two plausible years, replaced before delivery. Scoring is one point per question with a double points final round, the tie breaker is a closest number question about the guest of honor, and any dispute goes to the host, who checks the proof line and makes the final call. The run sheet budgets 50 minutes for rounds plus two 10 minute scoring breaks, 70 minutes in all, which leaves 20 minutes for the opening, disputes, and the finish. It sets score announcements after rounds two, four, and five, with a print list of twenty player sheets and one key. The difficulty note says the music, food and drink, and guest of honor rounds suit casual players, while the movies round and closest number finale suit strong teams.
