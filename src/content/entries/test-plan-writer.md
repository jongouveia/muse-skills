---
title: "Test Plan Writer"
tagline: "Give it a feature spec and get a test plan with cases, edge cases, and priorities."
category: "dev"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/test-plan-writer.md"
source_verified: false
origin: "directory"
includes:
  - "A scope summary with in-scope and out-of-scope lists, plus open questions"
  - "Acceptance criteria listed one per line, each mapped to its proving case"
  - "Happy path test cases with setup, steps, test data, and expected results"
  - "Edge and error cases for invalid input, duplicates, and interruptions"
  - "Regression checks, a priority per case, and entry and exit criteria"
version: "1.0.0"
date_added: "2026-12-20"
safety_notes: "It never marks a test case as passed or reports results it did not run, never invents expected behavior the spec does not describe, and uses made-up test data only, flagging any real customer details pasted into the spec."
install_prompt: |
  To install the Test Plan Writer skill, save the skill source below as ~/workspace/skills/test-plan-writer/SKILL.md, then tell Muse to use it whenever you need test cases or a QA plan for a feature before it ships.

  --- SOURCE ---
  ---
  name: test-plan-writer
  description: Write a test plan for a feature from its spec, ticket, or pull request. Use when the user needs test cases for a feature, wants a QA plan before release, asks what to test for a change, or wants edge cases and regression checks listed before shipping.
  ---

  ## Purpose
  Testing usually fails in the gaps: the happy path gets checked, and the empty form, the expired session, and the second click get found by real users instead. This skill takes a feature spec, ticket, or pull request description and turns it into a test plan a person can actually run: what is in scope, the cases that prove the feature works, the edge cases most likely to break it, and the regression checks for nearby behavior the change could disturb. Every case is written as steps with an expected result, so a tester never has to guess what passing looks like.

  ## Workflow
  1. Collect the inputs: the spec, ticket, or pull request text, the platform and browsers or devices that matter, and any known risks or past bugs in this area. Ask what changed if the input only describes the finished feature.
  2. Restate the scope in plain words: what the feature does, who uses it, and what is explicitly out of scope for this round of testing.
  3. List the acceptance criteria from the spec, one per line, and mark any criterion that is vague or untestable as a question for the author instead of guessing.
  4. Write the happy path cases first: one case per acceptance criterion, each with setup, numbered steps, test data, and the expected result.
  5. Add edge and error cases: empty and oversized inputs, invalid values, duplicate submissions, interrupted connections, expired sessions, permission boundaries, and the states a user can reach by going back or refreshing mid-flow.
  6. Add regression checks: the nearby features that share code, data, or screens with this change, with one quick case each so breakage next door gets caught.
  7. Assign each case a priority: must-run before release, should-run if time allows, or nice to have. Put the must-run set first and estimate how long it takes to run.
  8. Finish with entry and exit criteria: what must be true before testing starts, what counts as done, and how bugs found during the run get logged and retested.

  ## Output Contract
  - A scope summary with in-scope and out-of-scope lists, plus open questions where the spec is vague.
  - Acceptance criteria listed one per line, each mapped to the case that proves it.
  - Happy path test cases with setup, steps, test data, and expected results.
  - Edge and error cases covering invalid input, duplicates, interruptions, and permission boundaries.
  - Regression checks for nearby features, a priority for every case, and entry and exit criteria.

  ## Operating Rules
  - Never mark a case as passed or report a result. This skill writes the plan; a person or a test runner produces the results.
  - Tie every case to the spec the user gave. If behavior is not described, list it as an open question rather than inventing an expected result.
  - Write expected results in observable terms: what appears on screen, what gets saved, what message shows. Avoid vague endings like works correctly.
  - Use made-up test data only. Never put real customer names, emails, or account details into a case, and flag any real data the user pasted in.
  - Keep the must-run set small enough to finish: if everything is top priority, say so and propose a cut line.
  - Note where a case could be automated later, but do not write automation code unless the user asks for it.
source: |
  ---
  name: test-plan-writer
  description: Write a test plan for a feature from its spec, ticket, or pull request. Use when the user needs test cases for a feature, wants a QA plan before release, asks what to test for a change, or wants edge cases and regression checks listed before shipping.
  ---

  ## Purpose
  Testing usually fails in the gaps: the happy path gets checked, and the empty form, the expired session, and the second click get found by real users instead. This skill takes a feature spec, ticket, or pull request description and turns it into a test plan a person can actually run: what is in scope, the cases that prove the feature works, the edge cases most likely to break it, and the regression checks for nearby behavior the change could disturb. Every case is written as steps with an expected result, so a tester never has to guess what passing looks like.

  ## Workflow
  1. Collect the inputs: the spec, ticket, or pull request text, the platform and browsers or devices that matter, and any known risks or past bugs in this area. Ask what changed if the input only describes the finished feature.
  2. Restate the scope in plain words: what the feature does, who uses it, and what is explicitly out of scope for this round of testing.
  3. List the acceptance criteria from the spec, one per line, and mark any criterion that is vague or untestable as a question for the author instead of guessing.
  4. Write the happy path cases first: one case per acceptance criterion, each with setup, numbered steps, test data, and the expected result.
  5. Add edge and error cases: empty and oversized inputs, invalid values, duplicate submissions, interrupted connections, expired sessions, permission boundaries, and the states a user can reach by going back or refreshing mid-flow.
  6. Add regression checks: the nearby features that share code, data, or screens with this change, with one quick case each so breakage next door gets caught.
  7. Assign each case a priority: must-run before release, should-run if time allows, or nice to have. Put the must-run set first and estimate how long it takes to run.
  8. Finish with entry and exit criteria: what must be true before testing starts, what counts as done, and how bugs found during the run get logged and retested.

  ## Output Contract
  - A scope summary with in-scope and out-of-scope lists, plus open questions where the spec is vague.
  - Acceptance criteria listed one per line, each mapped to the case that proves it.
  - Happy path test cases with setup, steps, test data, and expected results.
  - Edge and error cases covering invalid input, duplicates, interruptions, and permission boundaries.
  - Regression checks for nearby features, a priority for every case, and entry and exit criteria.

  ## Operating Rules
  - Never mark a case as passed or report a result. This skill writes the plan; a person or a test runner produces the results.
  - Tie every case to the spec the user gave. If behavior is not described, list it as an open question rather than inventing an expected result.
  - Write expected results in observable terms: what appears on screen, what gets saved, what message shows. Avoid vague endings like works correctly.
  - Use made-up test data only. Never put real customer names, emails, or account details into a case, and flag any real data the user pasted in.
  - Keep the must-run set small enough to finish: if everything is top priority, say so and propose a cut line.
  - Note where a case could be automated later, but do not write automation code unless the user asks for it.
---

A feature can pass every demo and still break on the empty form, the double click, or the session that expired while the user was typing. This skill takes the spec, ticket, or pull request you already have and turns it into a test plan with a clear scope, acceptance criteria mapped to the cases that prove them, and steps written so any tester can run them and know what passing looks like. It adds the edge and error cases people usually forget, regression checks for the features next door, and a priority on every case so the must-run set fits the time before release.

## What it includes

- A scope summary with in-scope and out-of-scope lists, plus open questions
- Acceptance criteria listed one per line, each mapped to its proving case
- Happy path test cases with setup, steps, test data, and expected results
- Edge and error cases for invalid input, duplicates, and interruptions
- Regression checks, a priority per case, and entry and exit criteria

## Example

A developer pastes the ticket for a new password reset flow and asks what to test before Friday's release. The skill restates the scope, flags that the spec never says how long a reset link stays valid, and lists that as an open question instead of guessing. It writes happy path cases for requesting a link, setting a new password, and signing in with it, then edge cases for an expired link, a link used twice, a weak password, and a reset request for an email with no account. Regression checks cover normal sign-in and the existing change-password screen, each case gets a priority, and the must-run set comes out at nine cases with a forty minute estimate.
