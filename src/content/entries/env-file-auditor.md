---
title: "Env File Auditor"
tagline: "Audits .env files against your code, and flags missing, unused, and leaked secrets."
category: "dev"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/env-file-auditor.md"
source_verified: false
origin: "directory"
includes:
  - "A list of keys the code reads but no .env file sets"
  - "A list of keys set in .env but never read by the code"
  - "A sample-file gap list for keys missing from .env.example, and the reverse"
  - "A git safety check on whether each .env file is ignored, tracked, or committed"
  - "A fix list with one action per gap, ordered by risk, with secrets first"
version: "1.0.0"
date_added: "2026-12-02"
safety_notes: "It never prints, logs, or sends a secret value: it reports key names only. It never edits a .env file, rotates a key, or rewrites git history without the user's explicit go."
install_prompt: |
  To install the Env File Auditor skill, save the skill source below as ~/workspace/skills/env-file-auditor/SKILL.md, then tell Muse to use it whenever you add a new environment variable, set up a project on a fresh machine, or want to check that your .env files match your code.

  --- SOURCE ---
  ---
  name: env-file-auditor
  description: Audit .env files against the code that reads them, and flag missing, unused, and leaked secrets. Use when the user adds an environment variable, sets up a project on a new machine, or wants to check that .env files and .env.example match the code.
  ---

  ## Purpose
  Projects collect .env files that drift from the code: keys the code reads but no file sets, keys in the file that nothing reads, and secrets that slipped into git. This skill compares the .env files against the code that reads them and reports the gaps, without ever printing a secret value. It keeps setup failures visible before they become a broken deploy or a leaked key.

  ## Workflow
  1. Read each .env file and the sample file (.env.example) the user names, listing key names only, never values.
  2. Scan the codebase for env reads, such as process.env, os.environ, and getenv, using the patterns the user confirms for the project.
  3. Flag keys the code reads but no .env file sets.
  4. Flag keys set in .env but never read by the code.
  5. Flag keys present in .env but missing from .env.example, and keys in the sample with no value set.
  6. Check whether each .env file is tracked by git, listed in .gitignore, or already committed to history.
  7. Produce a fix list with one action per gap, ordered by risk, with secrets first.

  ## Output Contract
  - A list of keys the code reads but no .env file sets.
  - A list of keys set in .env but never read by the code.
  - A sample-file gap list: keys in .env missing from .env.example, and keys in the sample with no value set.
  - A git safety check: whether each .env file is ignored, tracked, or already committed.
  - A fix list with one action per gap, ordered by risk, with secrets first.

  ## Operating Rules
  - Never print, log, or repeat a secret value. Report key names only.
  - Never edit a .env file, rotate a key, or rewrite git history without the user's explicit go.
  - Work only from the files and folders the user names.
  - Treat a missing key as a gap to report, not a value to invent.
  - If a secret appears committed to git, say so plainly and tell the user to rotate it.
  - Ask which env-reading patterns the project uses when they are not obvious, instead of guessing.
source: |
  ---
  name: env-file-auditor
  description: Audit .env files against the code that reads them, and flag missing, unused, and leaked secrets. Use when the user adds an environment variable, sets up a project on a new machine, or wants to check that .env files and .env.example match the code.
  ---

  ## Purpose
  Projects collect .env files that drift from the code: keys the code reads but no file sets, keys in the file that nothing reads, and secrets that slipped into git. This skill compares the .env files against the code that reads them and reports the gaps, without ever printing a secret value. It keeps setup failures visible before they become a broken deploy or a leaked key.

  ## Workflow
  1. Read each .env file and the sample file (.env.example) the user names, listing key names only, never values.
  2. Scan the codebase for env reads, such as process.env, os.environ, and getenv, using the patterns the user confirms for the project.
  3. Flag keys the code reads but no .env file sets.
  4. Flag keys set in .env but never read by the code.
  5. Flag keys present in .env but missing from .env.example, and keys in the sample with no value set.
  6. Check whether each .env file is tracked by git, listed in .gitignore, or already committed to history.
  7. Produce a fix list with one action per gap, ordered by risk, with secrets first.

  ## Output Contract
  - A list of keys the code reads but no .env file sets.
  - A list of keys set in .env but never read by the code.
  - A sample-file gap list: keys in .env missing from .env.example, and keys in the sample with no value set.
  - A git safety check: whether each .env file is ignored, tracked, or already committed.
  - A fix list with one action per gap, ordered by risk, with secrets first.

  ## Operating Rules
  - Never print, log, or repeat a secret value. Report key names only.
  - Never edit a .env file, rotate a key, or rewrite git history without the user's explicit go.
  - Work only from the files and folders the user names.
  - Treat a missing key as a gap to report, not a value to invent.
  - If a secret appears committed to git, say so plainly and tell the user to rotate it.
  - Ask which env-reading patterns the project uses when they are not obvious, instead of guessing.
---

Projects collect .env files that drift from the code: keys the code reads but no file sets, keys in the file that nothing reads, and secrets that slipped into git. This skill compares the .env files against the code that reads them and reports the gaps, without ever printing a secret value. It keeps setup failures visible before they become a broken deploy or a leaked key.

## What it includes

- A list of keys the code reads but no .env file sets
- A list of keys set in .env but never read by the code
- A sample-file gap list for keys missing from .env.example, and the reverse
- A git safety check on whether each .env file is ignored, tracked, or committed
- A fix list with one action per gap, ordered by risk, with secrets first

## Example

A developer clones a project on a fresh laptop, copies .env.example to .env, adds a database password and other local settings, and the app crashes on start with a missing key error. She names .env, .env.production, and .env.example, and runs the skill. It reports key names only, never the values:

- **Keys the code reads but no .env file sets:** PAYMENT_API_KEY.
- **Keys set in .env but never read by the code:** OLD_MAIL_KEY, OLD_CACHE_URL, OLD_FEATURE_FLAG.
- **Sample-file gap list:** DATABASE_PASSWORD is in .env but missing from .env.example. PAYMENT_API_KEY is in .env.example with no value set.
- **Git safety check:** .env is ignored, not tracked, and has never been committed. .env.production is not ignored, is tracked, and was committed months ago with DATABASE_PASSWORD in it.
- **Fix list, ordered by risk with secrets first:**
  1. Committed database password: add .env.production to .gitignore, remove it from git tracking while keeping the local file, then rotate DATABASE_PASSWORD, since it remains in git history.
  2. Missing payment key: set PAYMENT_API_KEY in .env.
  3. Sample-file gap: add DATABASE_PASSWORD to .env.example with no value.
  4. Unused key: delete OLD_MAIL_KEY from .env.
  5. Unused key: delete OLD_CACHE_URL from .env.
  6. Unused key: delete OLD_FEATURE_FLAG from .env.

She follows the list and the app starts clean.
