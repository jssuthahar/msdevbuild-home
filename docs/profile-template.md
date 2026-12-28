# Member profile page: fields and fallbacks

`/u/<username>/` is rendered by `profileHtml()` in `src/lib/profile-page.ts`, at build time and again in
the browser from the live record. Everything comes from `publicProfiles/{uid}` in Firestore.

| Field | Needed | Used for | When it is empty |
| --- | --- | --- | --- |
| `username` | yes | Address, share links, LinkedIn campaign name | |
| `name` | yes | Heading, page title, description | |
| `headline` | no | Line under the name, role in the page title | "{role} specialising in {two skills}", then role, then skills, then left out |
| `photo` | no | Hero, contact bar, closing card, share image | First letter of the name |
| `experience` | no | Line above the name, Experience, years, CV | "MSDEVBUILD member"; no section and no years |
| `experience[].start`, `end`, `summary` | no | Dates, duration, up to three points | One-line role without a date column |
| `city`, `country` | no | Place, description | Left out |
| `openTo` | no | Green "Open to …" label. Free text, there is no yes/no field | Left out |
| `linkedin` | no | Main button, contact bar, closing card, two text links | Main button uses GitHub, then website. With none of them: Ask Nimbus, and no contact bar |
| `github`, `website` | no | Links beside the place | Left out |
| `bio` | no | About | Section left out |
| `nimbus` | no | Proudest work, extra questions, hide streak | Left out |
| `projects` | no | Projects, two or more needed for visitors | Section left out |
| `certifications` | no | Certifications from other providers, grouped by provider; questions, Nimbus, search data | Only MSDEVBUILD results show; with none, the section is left out |
| `certifications[].url` | no | "Verified link" when it is on the issuer's own site or Credly, otherwise "View certificate" | No link |
| `certifications[].expires` | no | "Expiring soon" (this month and the next two), "Expired". Expired ones are left out of search data | Never expires |
| `skills` | no | Skills, focus area, description | Section left out |
| `achievements` | no | Proven skills, Achievements, Credentials, Learning, "Verified" | "Member" label; sections left out |
| `education` | no | Education, CV | Section left out |
| `streak` | no | Achievements | Left out |
| `cover` | no | Accent colour | Azure |
| `searchable` | no | `no` adds noindex | Indexed |

- **Download CV** prints the page as a CV. It shows when there is a role or a school. There is no CV upload.
- **Stats** show when at least two of the three have a value. The third is certifications, else courses finished, else badges.
- **About** shows only what the banner does not say already (more text or proudest work).
- **Experience** shows the three latest of five or more roles; the rest open on request and in the printed CV.
- **Jump bar** shows from four sections.
- The owner sees prompts in place of empty sections.

## LinkedIn clicks

Links to the member's LinkedIn carry `utm_source=msdevbuild&utm_medium=profile&utm_campaign=<username>`.
A click sends the GA4 event `profile_linkedin_click` with `slug` and `position` (`hero`, `sticky`, `inline`,
`closing`, or `nimbus` for links in the chat), and adds 1 to `profileClicks/{username}.linkedin`. Nothing
about the visitor is stored, and the owner's own clicks are not counted. The count needs the
`profileClicks` rule from msdevbuild-admin to be deployed; until then it is refused and nothing else changes.
