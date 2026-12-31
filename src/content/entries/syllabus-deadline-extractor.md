---
title: "Syllabus Deadline Extractor"
tagline: "Give it a course syllabus and get every deadline in one sorted list."
category: "productivity"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/syllabus-deadline-extractor.md"
source_verified: false
origin: "directory"
includes:
  - "A deadline table sorted by date, with grading weight or points for each item"
  - "A grading summary that totals the weights and flags anything missing"
  - "A materials and rules list: required items, late policy, and drop rules"
  - "Busy week warnings where deadlines cluster, with the heaviest items marked"
  - "A start date plan for large items and questions to ask the instructor"
version: "1.0.0"
date_added: "2026-12-30"
safety_notes: "It never submits coursework, messages an instructor, or adds calendar events on its own. It copies dates exactly as written, flags vague or conflicting dates instead of guessing, and points back to the syllabus for policy wording."
install_prompt: |
  To install the Syllabus Deadline Extractor skill, save the skill source below as ~/workspace/skills/syllabus-deadline-extractor/SKILL.md, then tell Muse to use it whenever you get a new syllabus and want its deadlines, grading weights, and busy weeks laid out in one list.

  --- SOURCE ---
  ---
  name: syllabus-deadline-extractor
  description: Turn a course syllabus into a sorted deadline list with grading weights, required materials, and a week by week plan. Use when the user shares a syllabus, asks what is due in a class, wants assignment and exam dates pulled out, or wants a study schedule built from course dates.
  ---

  ## Purpose
  A syllabus buries the dates that matter inside pages of policies, reading lists, and fine print. This skill reads the whole document and pulls out every graded item, exam, and hard deadline, then sorts them by date with the weight each one carries. The result is one list a student can trust at a glance, plus a short plan for the weeks when several deadlines land at once. Anything the syllabus states vaguely is flagged as unclear instead of guessed.

  ## Workflow
  1. Collect the input: the syllabus text, file, or photos of its pages, plus the course name and term dates if they are not printed on it.
  2. Extract every dated item: assignments, quizzes, exams, presentations, lab reports, and required check ins, with the exact date and time as written.
  3. Attach the stakes: record the grading weight or points for each item when the syllabus gives them, and total the weights to check they add up.
  4. List required materials and rules that affect deadlines: textbooks, software, late policies, drop rules, and any attendance requirement tied to a grade.
  5. Sort and flag: order everything by date, mark the heaviest items, and flag clusters where three or more deadlines fall in one week.
  6. Build the plan: suggest start dates for large items based on their weight, and list questions to ask the instructor about anything unclear.

  ## Output Contract
  - A deadline table sorted by date, with item, date and time, and grading weight or points.
  - A grading summary showing how the final grade breaks down, with any missing weight flagged.
  - A materials and rules list covering required items, late policy, and drop rules.
  - A busy week warning naming clusters of deadlines and the heaviest items in each.
  - A start date plan for large items, plus a short list of questions for the instructor.

  ## Operating Rules
  - Copy dates and times exactly as written. If a date is vague, such as week of or to be announced, list it as unclear and never invent a specific day.
  - Show the weight math. If the weights do not total a full grade, say what is missing instead of adjusting the numbers.
  - Never submit work, message the instructor, or add anything to a calendar without the user asking. Deliver the list and let the user place it.
  - Flag conflicts inside the syllabus, such as two different dates for the same exam, and quote both places.
  - Keep policy summaries short and point back to the syllabus section, since the instructor's wording is the one that counts.
source: |
  ---
  name: syllabus-deadline-extractor
  description: Turn a course syllabus into a sorted deadline list with grading weights, required materials, and a week by week plan. Use when the user shares a syllabus, asks what is due in a class, wants assignment and exam dates pulled out, or wants a study schedule built from course dates.
  ---

  ## Purpose
  A syllabus buries the dates that matter inside pages of policies, reading lists, and fine print. This skill reads the whole document and pulls out every graded item, exam, and hard deadline, then sorts them by date with the weight each one carries. The result is one list a student can trust at a glance, plus a short plan for the weeks when several deadlines land at once. Anything the syllabus states vaguely is flagged as unclear instead of guessed.

  ## Workflow
  1. Collect the input: the syllabus text, file, or photos of its pages, plus the course name and term dates if they are not printed on it.
  2. Extract every dated item: assignments, quizzes, exams, presentations, lab reports, and required check ins, with the exact date and time as written.
  3. Attach the stakes: record the grading weight or points for each item when the syllabus gives them, and total the weights to check they add up.
  4. List required materials and rules that affect deadlines: textbooks, software, late policies, drop rules, and any attendance requirement tied to a grade.
  5. Sort and flag: order everything by date, mark the heaviest items, and flag clusters where three or more deadlines fall in one week.
  6. Build the plan: suggest start dates for large items based on their weight, and list questions to ask the instructor about anything unclear.

  ## Output Contract
  - A deadline table sorted by date, with item, date and time, and grading weight or points.
  - A grading summary showing how the final grade breaks down, with any missing weight flagged.
  - A materials and rules list covering required items, late policy, and drop rules.
  - A busy week warning naming clusters of deadlines and the heaviest items in each.
  - A start date plan for large items, plus a short list of questions for the instructor.

  ## Operating Rules
  - Copy dates and times exactly as written. If a date is vague, such as week of or to be announced, list it as unclear and never invent a specific day.
  - Show the weight math. If the weights do not total a full grade, say what is missing instead of adjusting the numbers.
  - Never submit work, message the instructor, or add anything to a calendar without the user asking. Deliver the list and let the user place it.
  - Flag conflicts inside the syllabus, such as two different dates for the same exam, and quote both places.
  - Keep policy summaries short and point back to the syllabus section, since the instructor's wording is the one that counts.
---

The first week of a course is when deadlines get lost. The syllabus is long, the important dates hide between policy paragraphs, and the one exam worth a third of the grade sits in a table nobody rereads until it is close. This skill reads the document once and hands back the part you will actually use: every assignment, quiz, and exam in date order, with the weight each one carries, the materials you need to buy, and the late and drop rules that change how you plan. It also calls out the weeks where deadlines pile up, so a heavy project gets a start date weeks ahead instead of a late night the day before.

## What it includes

- A deadline table sorted by date, with grading weight or points for each item
- A grading summary that totals the weights and flags anything missing
- A materials and rules list: required items, late policy, and drop rules
- Busy week warnings where deadlines cluster, with the heaviest items marked
- A start date plan for large items and questions to ask the instructor

## Example

A student pastes a twelve page biology syllabus in the first week of term. The skill returns a table of fourteen dated items sorted by date, each with its date, time, and grading weight, from weekly lab reports at two percent each to a midterm and final worth twenty five percent apiece. The grading summary shows how the grade breaks down and notes that the weights total only ninety percent, with participation mentioned but never priced. The materials and rules list covers the required textbook and lab manual, the late policy, and the drop rules, with the lowest lab report rule marked unclear. The busy week warning flags the third week of October, when a lab report, a midterm, and a group presentation land within four days, and marks the midterm as the heaviest of the three. The plan suggests starting the presentation research two weeks earlier, and the question list asks the instructor how participation is graded and whether the lowest lab report is dropped, since the syllabus says both yes and no in different sections.
