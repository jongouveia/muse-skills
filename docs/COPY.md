# Site copy (verbatim; page code uses these strings)

## Directory chrome

- Site name: Muse Skills
- Nav: Skills · Starter packs · Guides · About · Submit a skill (below 360px wide the button shows "Submit"; its accessible name stays "Submit a skill")
- Search placeholder: Search skills
- Filter panel: Clear filters · "{n} of {m} skills" · group labels "category" and "type"
- Empty state: No skills match your filters.
- Row actions: View · Copy install prompt · Copied
- Status: Ready to copy. · Paste it into your Muse chat.
- Entry sections: What it does · What this one touches · Install · Full source · Details · Source · View source
- Theme toggle label: Toggle theme
- 404 line: That page is not in the directory.
- 404 button: Back to skills

## Homepage

- H1: Ready-to-use skills for Muse AI.
- Offer line: Muse is Meta's new AI assistant. One paste installs the whole thing. Pick a skill, read its full source, copy the install prompt, and paste it into your Muse chat. Skills, prompt packs, scheduled workflows, and config snippets, all free.
- How it works, three steps:
  1. Copy. Choose Copy install prompt on any skill. The install prompt goes to your clipboard.
  2. Paste. Open your Muse chat and paste the block.
  3. Confirm. Muse creates the skill, asks before it schedules anything, and tells you the trigger phrases.

## Entry page

- Breadcrumb: Skills / {Category name} / {Title}
- Labels: What it does · Before you install · What this one touches · Install · Full source · Details · Source · Author · Version · Added · Type · Includes
- Type values: skill · prompt pack · workflow · config
- Author note under the author name: "Written for this directory" for seed entries; "Unverified source" for shared entries not yet verified
- Install intro: Copy this block and paste it into your Muse chat. Muse does the install and confirms when it's done.
- Before you install heading: Before you install
- Warnings body:
  - A shared skill carries somebody else's instructions. Read the source before you install it.
  - Never paste an API key, password, or token into anything a skill asks for. Legitimate skills use Muse's own secure flows.
  - Installing copies the setup into your own environment. It gives the author nothing.
- Source intro: This is the exact text Muse installs. Read it. That's the whole trust model.
- Source copy label: Copy source
- Scope section ("What this one touches"): the entry's own safety_notes, kept apart from the three global lines
- Related heading: More in {Category name}

## Spaces

Strings live in `PROMPT_COPY.build` in `src/lib/categories.ts`; a Space entry swaps them in for the install strings.

- Page title: Muse AI Spaces: Copy-Paste Build Prompts | Muse Skills
- H1: Muse AI Spaces to copy
- Meta description: Copy a build prompt, paste it into Muse AI, and get a wedding planner, trip board, recipe collection, or money dashboard in your sidebar.
- Lead: A Space is a tracker, planner, or board that Muse builds in your sidebar from a prompt you paste. Pick one, copy its build prompt, and paste it into your Muse chat. Each Space works from what you type in. If a spec offers an optional app connection, it says so, and Muse asks before it connects.
- Row and entry actions: Copy build prompt
- Entry labels: Before you build · Build · Build prompt · Space spec
- Build help: Copy this block and paste it into your Muse chat. Muse builds the Space and adds it to your sidebar.
- Trust line: This is the exact spec Muse builds from. Read it. That's the whole trust model.
- Tested badge title: The build prompt built this Space in a Muse session.
- Before you build lines:
  1. A Space spec carries somebody else's instructions. Read the spec before you build it.
  2. Connect only the apps the spec names. Never paste an API key, password, or token into chat.
  3. Building copies the setup into your own Muse. It gives the author nothing.

## Category page

- Heading pattern: "{Category name}" with the count: "{n} skills" ("1 skill")
- Categories: Deal hunting · Productivity · Money & finance · Shopping · Creative · Marketing · Dev & automation

## Submit page

- Heading: Submit a skill
- Intro: Share a skill, prompt pack, workflow, or config snippet. A person reviews every submission against the checklist below before it's listed.
- Form fields: Name · Type (skill, prompt, workflow, config) · Full source · Where you shared it (optional) · Your name or handle
- Button: Open a prefilled GitHub issue
- Checklist heading: What we check
- Checklist:
  - The full source reads on the page. Nothing hidden behind a link.
  - It never asks for a credential.
  - It never sends your data to a third party.
  - The install prompt worked end to end in a fresh Muse chat.
  - The author is credited. Link it if you shared it publicly; otherwise a name or handle is enough.

## About page

- Heading: About Muse Skills
- What a skill is: Muse is Meta's new AI assistant. This directory lists four kinds of entry:
  - Skill. A SKILL.md file: a name, a description, and the steps Muse follows when you use a trigger phrase.
  - Prompt pack. A reusable prompt you call by name.
  - Workflow. A skill on a schedule.
  - Config. A snippet for a setting, like your feed prompt.
- How one paste works: Every skill ships an install prompt. It tells Muse where to create the skill, includes the full source, and asks Muse to confirm the trigger phrases. Workflows and configs make Muse ask you before it schedules or writes anything.
- Safety policy heading: Safety policy
- Safety policy: one list of four: the three Before you install lines above, then: We test submitted install prompts in a fresh Muse chat before we list them.
- Curation heading: How skills get here
- Curation: We sweep X, Threads, Reddit, and GitHub each week for shared Muse skills, and we take submissions. New skills land in a weekly batch. Entries marked "Written for this directory" came from its editors or from Muse itself; each one says so on its page.
- Independence: Muse Skills is an independent community directory. It isn't affiliated with Meta. Muse and Muse AI are Meta's names.

## Privacy page

- Title: Privacy policy | Muse Skills
- H1: Privacy policy
- Lead: Muse Skills has no accounts and no sign-in. This page explains what the site records when you visit and where that data goes.
- Date line (under the lead): Effective December 14, 2026.
- Analytics: The site uses Microsoft Clarity to see how visitors use its pages. Clarity is the only analytics tool on the site. It records session replays and heatmaps, which show how you scroll, click and move through a page. When Clarity loads, it sets cookies in your browser. On this site, `_clck` keeps a Clarity user ID for this site, and `_clsk` joins your page views into one session recording. Clarity also sets third-party cookies on Microsoft domains. On clarity.ms it sets `CLID`, `MUID`, `SM`, `MR` and `ANONCHK`. On bing.com it sets `MUID`, `MR` and `SRM_B`. Microsoft describes them this way: `CLID` records the first time Clarity saw your browser on any site that uses Clarity. `MUID` identifies browsers that visit Microsoft sites, and Microsoft uses it for advertising, site analytics and other operational purposes. `SM` syncs `MUID` across Microsoft domains, `MR` tells Microsoft whether to refresh `MUID`, and `ANONCHK` is always 0 for Clarity. Microsoft's Clarity cookie list does not describe `SRM_B`. Clarity loads, and sets these cookies, only in two cases: you visit from outside the European Economic Area, the United Kingdom and Switzerland and have not declined, or you accepted. It does not load while your browser sends a Global Privacy Control signal. Microsoft processes this data under the Microsoft Privacy Statement (link: https://privacy.microsoft.com/privacystatement).
- Submissions: The submit form does not send anything to us. It opens a prefilled issue on GitHub, and nothing is posted until you create that issue there. The GitHub General Privacy Statement (link: https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement) covers the issue.
- Consent (after the Analytics paragraph): If you visit from the European Economic Area, the United Kingdom or Switzerland, the site asks first, unless your browser sends Do Not Track, which the site treats there as a decline. The site finds your region from your IP address, or from your browser's time zone when the IP address shows no country. Clarity does not load until you accept, so it sets none of these cookies before then. You can change your choice under Cookie settings. If you decline after you accepted, Clarity stops from the next page you open, and the site deletes the `_clck` and `_clsk` cookies. If your browser sends a Global Privacy Control signal, the site treats it as a decline wherever you visit from, even if you accepted before. Clarity then does not load, the site deletes the `_clck` and `_clsk` cookies, and Accept under Cookie settings stays off while the signal is on. The site cannot delete the cookies on clarity.ms and bing.com. You can clear them in your browser settings. ("Cookie settings" is a button that reopens the consent bar.)
- Theme setting: The site saves your light or dark theme choice in your browser's local storage. That choice is not sent to us.
- Contact: Send questions about this page to jon@pixelcove.co.

## Consent bar

Shown only to visitors in the EEA, the UK and Switzerland who have not chosen yet, and to anyone who opens Cookie settings.

- Sentence: Choose whether Muse Skills may load Microsoft Clarity, which uses cookies to see how visitors use the site.
- Link: Privacy policy (to /privacy/)
- Buttons: Accept · Decline (same outline style)
- GPC note (shown under the sentence only when the browser sends Global Privacy Control; Accept is disabled then): Your browser's privacy signal keeps Clarity off.

## Starter packs

- Index h1: Starter packs
- Pack page: Copy all {n} install prompts · Skills in this pack · Before you install (same three lines as the entry page)

## Guides

- Index h1: Guides
- Guide copy lives in `src/content/guides/*.md` and passes desk.py and slopscan `--genre docs`.

## Sitemap page

- Title: Sitemap | Muse Skills
- Meta description: Every page on Muse Skills: skills by category, Spaces, starter packs, guides, and the about, submit and privacy pages.
- h1: Sitemap
- Sections: Pages · Skills by category (each category, then its skills) · Spaces · Starter packs · Guides. Lists come from the content collections; `npm run build` fails if the page misses a URL in the XML sitemap.

## Footer

- Columns: Browse (Skills, then each category) · Project (Starter packs, Guides, About, Submit a skill, Privacy, Sitemap, Cookie settings, GitHub). Cookie settings is a button that reopens the consent bar.
- Note: Independent community directory. Not affiliated with Meta.
