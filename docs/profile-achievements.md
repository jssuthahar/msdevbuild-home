# Member profile achievements: data and rules

Badges and progress on `/u/<username>/` are worked out from the member's public profile. Nothing is
stored twice, so a visitor can trace every number to a result on the page.

## What is stored

`publicProfiles/{uid}.achievements` in Firestore: a JSON string, 3,000 characters at most
(`firestore.rules` in msdevbuild-admin). Each item:

| Field | Type | Notes |
| --- | --- | --- |
| `kind` | `cert`, `mock` or `learning` | Certificate, passed exam, or lesson progress |
| `exam` | string, up to 24 | Course slug: `az-900`, `py-101`, `ai-shopping-agent` |
| `code` | string, up to 12 | `AZ-900`, `PY-101`, `ASA-101` |
| `title` | string, up to 90 | |
| `detail` | string, up to 90 | `12 of 60 lessons`, `870/1000`, `Final exam 94%` |
| `date` | `YYYY-MM-DD` | Date of the result, or of the last lesson |
| `url` | string | Must be on an MSDEVBUILD course path |
| `id` | string, optional | Certificate ID |

There is one item per `kind` and `exam`. Azure results come from the member's account. Python,
System Design and AI results come from the browser (`src/lib/python/achievements.ts`).

## What is worked out

`memberProgress(profile)` in `src/lib/member-progress.ts`:

```ts
{
  tracks: [{ id, code, title, area, areaName, completed, total, pct, lastActivity, url, certified }],
  inProgress, completed,   // number of tracks
  overall,                 // % of lessons done across started tracks, null when none is started
  xp,                      // 20 per lesson, 100 per course passed
  level: { n, name, next } // next = XP needed for the next level, null at the top
}
```

`badges(profile)` in `src/lib/badges.ts`:

```ts
{ id, area, label, glyph, tier, earned, why, how, href, date? }
```

- `area`: `courses`, `python`, `system-design`, `ai`, `azure` or `community`.
- `date` is left out for badges based on the profile itself (skills, years, mentoring), because no
  date is stored for them.
- The blog records nothing per member, so there are no blog badges.

## Streak

`publicProfiles/{uid}.streak`: `"<days>@<last active day>"`, for example `12@2026-12-19`, or left
out below 2 days. It comes from the active days in the member's browser (`msdb:python:v1`, `days`,
up to 60) and is saved when a lesson or exam updates the public profile. The longer running streak
wins when a member uses two devices. The page shows it only while it is running: last active today
or yesterday (UTC).

If Firestore refuses the field, because the rules are older than the site, the profile is published
without it.

## Hiring details and Ask Nimbus

`publicProfiles/{uid}.nimbus`: JSON, 4,000 characters at most (`src/lib/hiring.ts`):

```ts
{ mode, notice, relocate, languages, proud, qa: [{ q, a }] /* up to 4 */, hideStreak }
```

Members edit it at `/profile/#hiring`. Nimbus (`src/lib/nimbus-profile.ts`) answers on profile pages
from published fields only, with no AI service. When the profile lacks an answer it says so. A
member's own question and answer wins over the built-in answers. Microsoft exams it suggests are in
`EXAMS`: keep them to exams that are not retired and have a live MSDEVBUILD course.

## Differences to know

- **XP in the Python course pages** includes labs and challenges, so it can be higher than the
  profile's XP, which counts only public results.

## Pages

| URL | Built from |
| --- | --- |
| `/u/<username>/` | `src/lib/profile-page.ts` |
| `/u/<username>/badge/<id>/` | Earned badges only, `noindex` |
| `/u/<username>/badge/<id>/og.png` | 1200×630, falls back to `og-default.png` |

Badge pages are made at build time (every push, and daily at 00:30 UTC). Until then the link opens
the profile through `src/pages/404.astro`.

## Adding a badge

Add it to the list in `badges.ts` with an `area`, a `why` that states the evidence and a `how`
that says how to unlock it. Use lowercase letters only for the `id`: it becomes the URL.
