I've prepared a comprehensive product vision and development README for **MSDEVBUILD**, based on our discussions.

This is designed to be the master document your development team or AI coding agent can use to understand the product, architecture, features, implementation phases, and long-term direction.

# MSDEVBUILD

## The Next-Generation Development Environment

**Tagline:** Learn. Think. Build.

**Product Vision:** Build an AI-powered software development and learning environment that helps anyone understand technology, experiment with code, engineer solutions, and develop real-world applications.

**Product Category:** AI-Powered Development & Learning Platform

**Website:** [https://www.msdevbuild.com/](https://www.msdevbuild.com/)

---

# 1. Product Vision

## 1.1 What is MSDEVBUILD?

MSDEVBUILD is not another traditional programming tutorial website.

It is a unified development environment where learners, students, developers, and software engineers can:

- Discover technologies and career paths.
- Understand programming and engineering concepts.
- Learn through interactive lessons and visual explanations.
- Experiment with programming languages in browser-based playgrounds.
- Use AI to understand, plan, generate, and improve code.
- Design software architecture.
- Build real-world applications.
- Test, debug, and validate solutions.
- Integrate with GitHub.
- Develop professional portfolios.
- Demonstrate practical engineering capabilities.

## 1.2 The Problem We Solve

Software development is changing rapidly.

Today, people can generate code using AI assistants and tools such as GitHub Copilot. However, generating code does not automatically mean understanding software development.

Common problems:

1. Beginners do not know where to start.
2. Developers copy AI-generated code without understanding it.
3. Learners struggle to connect programming concepts with real-world applications.
4. Tutorials teach individual technologies but rarely connect the entire development lifecycle.
5. Developers lack structured guidance for architecture, testing, security, and deployment.
6. Students struggle to demonstrate practical engineering skills.
7. Learning resources are distributed across multiple platforms.

**MSDEVBUILD addresses these problems by connecting learning, understanding, experimentation, AI assistance, and real-world software development.**

## 1.3 Our Philosophy

AI can generate code.

But developers must understand:

- What needs to be built.
- Why a particular solution is required.
- How the architecture works.
- Whether the generated solution is correct.
- How to identify problems.
- How to validate security and performance.
- How to deliver production-ready applications.

MSDEVBUILD should develop these capabilities.

---

# 2. Market Positioning

MSDEVBUILD should not position itself as a direct copy of existing educational platforms.

| Platform       | Primary positioning                                                       |
| -------------- | ------------------------------------------------------------------------- |
| W3Schools      | Programming tutorials                                                     |
| TutorialsPoint | Technical tutorials and references                                        |
| ByteByteGo     | Visual engineering and system design                                      |
| GitHub Copilot | AI coding assistance                                                      |
| Cursor         | AI-assisted development environment                                       |
| MSDEVBUILD     | Connected learning, understanding, experimentation, and software building |

## Our Differentiation

MSDEVBUILD combines five experiences:

1. Discover.
2. Understand.
3. Experiment.
4. Build.
5. Prove.

The platform should connect these experiences rather than treating them as independent websites.

---

# 3. Target Audience

### 3.1 Beginners

People with little or no programming knowledge.

Needs:

- Understand programming fundamentals.
- Learn step by step.
- Experiment without complex installation.
- Build their first application.

### 3.2 Students

School, college, and university students.

Needs:

- Structured learning paths.
- Practical exercises.
- Real-world projects.
- Career preparation.
- Portfolio development.

### 3.3 Working Developers

Developers with existing programming experience.

Needs:

- Learn new frameworks.
- Understand modern architecture.
- Work with AI development tools.
- Improve engineering practices.
- Solve practical development challenges.

### 3.4 Experienced Engineers

Senior developers, architects, and technical professionals.

Needs:

- Advanced system design.
- Cloud architecture.
- AI engineering.
- Performance and security.
- Engineering best practices.

### 3.5 Career Changers

People transitioning into software development.

Needs:

- Structured learning roadmaps.
- Guided practical projects.
- Skills assessment.
- Professional portfolio.

---

# 4. Core Product Architecture

The platform consists of six primary modules.

## Module 1: Discover

Purpose: Help users identify what they should learn and build.

Features:

- Technology discovery.
- Career roadmaps.
- Learning paths.
- Skill assessments.
- Technology comparisons.
- Industry use cases.
- Recommended projects.

Example learning paths:

- Python Developer.
- .NET Developer.
- Full Stack Developer.
- Flutter Developer.
- Azure Cloud Engineer.
- AI Application Developer.
- AI Agent Developer.
- Data Scientist.
- DevOps Engineer.

## Module 2: Learn

Purpose: Provide structured technical education.

Features:

- Programming tutorials.
- Step-by-step explanations.
- Visual diagrams.
- Interactive examples.
- Code snippets.
- Practical exercises.
- Knowledge checks.
- Technical quizzes.
- Interview questions.
- Learning progress.

### Supported technologies

**Programming**

- Python
- JavaScript
- TypeScript
- C#
- Java
- Dart
- HTML
- CSS
- SQL

**Frameworks**

- .NET
- ASP.NET Core
- Flutter
- React
- Angular
- Node.js

**Cloud**

- Microsoft Azure
- AWS
- Cloud fundamentals
- Cloud architecture
- DevOps

**Artificial Intelligence**

- Generative AI
- Large Language Models
- AI Agents
- RAG
- Machine Learning
- AI application development
- Prompt engineering

**Engineering**

- REST APIs
- GraphQL
- Databases
- System design
- Microservices
- Security
- Testing
- CI/CD

### Learning experience requirements

Every lesson should contain:

1. Learning objectives.
2. Simple explanation.
3. Real-world analogy.
4. Technical explanation.
5. Visual representation when useful.
6. Code example.
7. Interactive experiment where supported.
8. Practical exercise.
9. Knowledge check.
10. Real-world application.
11. Related lessons.

Content must support beginners through experienced engineers.

---

## Module 3: Playground

Purpose: Let users experiment with technologies directly in their browser.

This module is essential to the MSDEVBUILD experience.

### Core features

- Browser-based code editor.
- Syntax highlighting.
- Code execution where supported.
- Live output.
- Error reporting.
- Multiple device previews.
- Example projects.
- Save and load code.
- Reset environment.
- Share experiments.
- AI code explanation.
- AI debugging assistance.

### Programming playgrounds

| Technology | Required experience                                |
| ---------- | -------------------------------------------------- |
| HTML       | Live browser preview                               |
| CSS        | Live styling preview                               |
| JavaScript | Browser execution                                  |
| Python     | Browser or isolated execution                      |
| SQL        | Database query playground                          |
| Flutter    | Mobile UI preview and supported execution workflow |
| .NET       | Isolated application execution                     |

### Device preview

Support:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

For Flutter, provide an interactive mobile-style preview.

### Technical requirements

- Use sandboxed execution.
- Never execute untrusted code directly on the main application server.
- Apply execution timeouts.
- Apply CPU and memory limits.
- Restrict filesystem access.
- Restrict network access by default.
- Prevent cross-user access.
- Monitor resource consumption.

---

## Module 4: AI Studio

Purpose: Make AI an intelligent development assistant rather than simply a code-generation chatbot.

### 4.1 AI Learning Assistant

Capabilities:

- Explain programming concepts.
- Explain existing code.
- Explain errors.
- Generate examples.
- Compare alternative implementations.
- Provide hints.
- Adapt explanations to skill level.

### 4.2 AI Development Assistant

Capabilities:

- Understand project requirements.
- Generate implementation plans.
- Recommend technology stacks.
- Suggest architecture.
- Generate code.
- Explain generated files.
- Identify bugs.
- Suggest refactoring.
- Generate unit tests.
- Review code.
- Recommend security improvements.

### 4.3 AI Architecture Assistant

Capabilities:

- Create system architecture proposals.
- Generate architecture diagrams.
- Explain database relationships.
- Design API contracts.
- Recommend cloud services.
- Identify potential bottlenecks.
- Compare architectural alternatives.

### 4.4 AI Project Assistant

Capabilities:

- Convert ideas into requirements.
- Generate user stories.
- Create development tasks.
- Track implementation progress.
- Review project milestones.
- Generate documentation.

### 4.5 AI Safety and Quality

AI-generated code must never automatically be treated as production-ready.

Provide:

- Code validation.
- Security checks.
- Test execution.
- Dependency review.
- Human approval before deployment.
- Clear warnings about unverified output.

### AI Provider Architecture

Build a provider-independent integration layer.

Potential providers:

- OpenAI.
- Microsoft Azure AI.
- Anthropic.
- Other supported AI providers.

Requirements:

- Secure API key management.
- Provider configuration.
- Model selection.
- Usage tracking.
- Token consumption tracking.
- Rate limiting.
- Cost management.
- Error handling.
- Provider fallback where appropriate.

Do not expose provider API keys in frontend code.

---

## Module 5: Projects

Purpose: Connect learning with actual software development.

### Project categories

- Beginner programming projects.
- Web development.
- Mobile development.
- Backend development.
- Cloud applications.
- AI applications.
- AI agents.
- Data engineering.
- Enterprise applications.

### Project lifecycle

Every project should support the following workflow:

1. Select project.
2. Understand business requirements.
3. Define functional requirements.
4. Design system architecture.
5. Define database structure.
6. Create API specifications.
7. Plan implementation.
8. Build the application.
9. Test the application.
10. Review security.
11. Deploy.
12. Document the solution.
13. Publish portfolio.

### Example project

**Build an E-commerce Application**

Requirements:

- User registration.
- Authentication.
- Product management.
- Shopping cart.
- Order management.
- Payment integration.
- Admin dashboard.

Expected deliverables:

- Requirements document.
- Architecture diagram.
- Database schema.
- Backend API.
- Frontend application.
- Test cases.
- Deployment documentation.
- GitHub repository.

### GitHub Integration

Support:

- Connect GitHub accounts.
- Create repositories with user permission.
- Push project files.
- Generate README files.
- Track commits.
- Review code.
- Display project links.
- Build portfolios.

All GitHub permissions must be transparent and user-authorized.

---

## Module 6: Prove – My Journey

Purpose: Help learners demonstrate their actual capabilities.

Features:

- Learning dashboard.
- Skill tracking.
- Completed lessons.
- Completed exercises.
- Project achievements.
- Assessment results.
- GitHub projects.
- Portfolio.
- Learning streaks.
- Shareable achievements.
- Verifiable certificates where applicable.

### Assessment types

- Knowledge assessments.
- Practical coding exercises.
- Debugging challenges.
- Architecture assessments.
- Project evaluations.
- Technical interviews.

Do not issue achievements based solely on watching lessons. Practical skills should be assessed separately.

---

# 5. Signature Feature: AI Development Journey

This is the most important differentiating experience.

## Concept

A user arrives with an application idea.

MSDEVBUILD guides them from the initial idea through to a working application.

### Example

User input:

"I want to build a school management application."

The system guides the user through:

**Step 1: Understand**

- Identify business problems.
- Identify users.
- Define requirements.

**Step 2: Design**

- Recommend architecture.
- Design database.
- Define APIs.
- Select technology.

**Step 3: Plan**

- Break requirements into tasks.
- Define development milestones.
- Identify dependencies.

**Step 4: Build**

- Generate starter code.
- Explain code.
- Help implement features.
- Provide debugging assistance.

**Step 5: Test**

- Generate tests.
- Run tests.
- Review security.
- Validate business logic.

**Step 6: Deploy**

- Configure hosting.
- Explain cloud infrastructure.
- Prepare CI/CD.
- Deploy with user approval.

**Step 7: Prove**

- Generate project documentation.
- Connect GitHub.
- Publish portfolio.
- Record demonstrated skills.

This should be a guided workflow with checkpoints, not a single AI prompt that generates an entire application without validation.

---

# 6. Website Navigation

Proposed primary navigation:

- Home
- Discover
- Learn
- Playground
- AI Studio
- Projects
- System Design
- My Journey

Utility navigation (shared on every subdomain):

- Azure Academy (azure.msdevbuild.com).
- Blog (blog.msdevbuild.com).
- Sign in / Profile.

### Secondary navigation

Under Learn:

- Programming.
- Frameworks.
- Cloud.
- AI.
- Databases.
- Software Engineering.
- Certifications.

Under Playground:

- HTML/CSS.
- JavaScript.
- Python.
- SQL.
- Flutter.
- .NET.

Under Projects:

- Beginner.
- Intermediate.
- Advanced.
- AI Projects.
- Cloud Projects.
- Industry Projects.

Navigation must remain simple and responsive.

---

# 7. Homepage Requirements

The homepage should communicate the product vision immediately.

## Hero section

Brand:

MSDEVBUILD

Headline:

**Don't just learn to code. Learn to build.**

Description:

Understand technology. Work with AI. Build real-world solutions.

Primary CTA:

- Start Building.

Secondary CTA:

- Explore Learning Paths.

## Homepage sections

1. Hero section.
2. What do you want to achieve?
3. Explore technologies.
4. Interactive playground preview.
5. AI development environment.
6. Real-world projects.
7. Learning journeys.
8. Engineering concepts.
9. Community and achievements.
10. Newsletter subscription.
11. Mission and education initiative.

### Design principles

- Modern global technology brand.
- Professional and futuristic.
- Clean typography.
- Responsive layouts.
- Dark and light themes.
- Consistent component design.
- Accessible colors and controls.
- Fast loading.
- SEO-friendly content.

Avoid making the website look like a traditional documentation portal.

---

# 8. Home Platform and Shared Foundation (msdevbuild.com)

The home site at [https://www.msdevbuild.com/](https://www.msdevbuild.com/) is the hub of the MSDEVBUILD family. It owns the shared foundation that every MSDEVBUILD property reuses. These properties are:

| Property         | URL                                                          | Role                                                             |
| ---------------- | ------------------------------------------------------------ | ---------------------------------------------------------------- |
| Home             | [www.msdevbuild.com](https://www.msdevbuild.com/)            | Hub, login, user profile, System Design, Discover, Learn         |
| Azure Academy    | [azure.msdevbuild.com](https://azure.msdevbuild.com/)        | Dedicated Microsoft and Azure learning                           |
| Knowledge Hub    | [blog.msdevbuild.com](https://blog.msdevbuild.com/)          | Technical articles, shorts, engineering stories                  |

**Rule:** build it once and reuse it everywhere. Styles, configuration, login and tooling are shared, and are not copied into each site. Each subdomain stays a separate application that deploys on its own. They share the foundation, not the codebase.

## 8.1 Reuse Existing Config and Tools

The blog already has working configuration and tooling. The home site must reuse it rather than rebuild it. Before any new code is written, inventory what the blog repository already provides and move the shared parts into common packages.

Reuse candidates:

- **Site and brand config.** Site name, author entity, social links, default SEO meta, and Open Graph defaults.
- **SEO and AEO guards.** The existing `check-seo` and `check-aeo` guard scripts, run against home pages in CI.
- **Content quality guards.** The humanizer and style checks used for blog articles, applied to System Design pages.
- **Diagram pipeline.** The draw.io kit and PNG export, used for System Design diagrams.
- **Banner and share-image pipeline.** The 1200x630 cover generation, used for home and System Design pages.
- **Agents.** The blog, diagram, banner and SEO agents, extended to cover home content.

Suggested shared structure (monorepo or published packages, decided after the blog repository is assessed):

```
msdevbuild/
  packages/
    config/        # site, brand, nav, footer, feature flags, env schema
    ui/            # design tokens, base CSS, header, footer, shared components
    auth/          # Firebase init, session helpers, auth guards, login UI
    seo/           # meta, JSON-LD entity graph, sitemap helpers
  tools/
    guards/        # check-seo, check-aeo, humanizer (reused from blog)
    diagrams/      # draw.io kit (reused from blog)
    banners/       # share-image generation (reused from blog)
  apps/
    home/          # www.msdevbuild.com
    blog/          # blog.msdevbuild.com (existing, migrated last)
    azure/         # azure.msdevbuild.com (existing, migrated last)
```

Do not move the blog or Azure Academy into this structure until the home site works on the shared packages. Migrate the existing sites last, one at a time.

## 8.2 Shared Styles and Design System

Every subdomain must look like one product.

- **Design tokens.** One source for color, typography, spacing, radius, shadow and motion, published as CSS custom properties (for example `--mdb-color-primary`).
- **Themes.** Light and dark themes from the same tokens. The user's choice is remembered across all subdomains in a cookie scoped to `.msdevbuild.com`.
- **Shared chrome.** The same header, footer and global navigation on every subdomain. A switcher links Home, Azure Academy and Blog.
- **Shared components.** Buttons, cards, tags, callouts, code blocks, diagram frames, profile avatar, and login button.
- **Versioning.** The UI package is versioned. A change to tokens or chrome is released once and picked up by each site deliberately.

A change to the brand color must take one edit, not three.

## 8.3 Login and Identity (Firebase)

One MSDEVBUILD account works on every subdomain.

**Provider:** Firebase Authentication.

**Sign-in methods:**

- Google.
- GitHub (also used later for the Projects GitHub integration).
- Microsoft account (fits the Azure Academy audience).
- Email link (passwordless).

**Single sign-on across subdomains.**

The Firebase client SDK stores its sign-in state per origin, so a login on `www.msdevbuild.com` is not automatically visible on `blog.msdevbuild.com` or `azure.msdevbuild.com`. Shared login therefore needs a server-side session:

1. The user signs in on the home site through the Firebase client SDK.
2. The home backend exchanges the Firebase ID token for a **Firebase session cookie** (Admin SDK `createSessionCookie`).
3. The cookie is set as `HttpOnly`, `Secure`, `SameSite=Lax`, with `Domain=.msdevbuild.com`.
4. Each subdomain verifies the cookie on its server (`verifySessionCookie`) to know who the user is.
5. If a subdomain needs the client SDK (for example, to read Firestore directly), its backend mints a custom token and the page calls `signInWithCustomToken`.
6. Sign-out clears the shared cookie and revokes refresh tokens, so it signs the user out everywhere.

**Login entry point:** `www.msdevbuild.com/login?returnTo=<url>`. Subdomains link there and do not build their own login screens. Validate `returnTo` against an allow-list of MSDEVBUILD domains to prevent open redirects.

**Configuration:**

- Add `www`, `blog` and `azure` subdomains (and local dev hosts) to Firebase **Authorized domains**.
- Firebase web config lives in `packages/config`. Service-account credentials stay in server-side secrets only, never in the repository.
- Separate Firebase projects for development and production.

## 8.4 Linking Azure Academy and the Blog

The subdomains stay separate apps. The home site connects them.

**Azure Academy (`azure.msdevbuild.com`)**

- Shared header, footer, theme and login.
- Home navigation and Learn pages link to Azure Academy for all Azure content. Do not duplicate it on the home site.
- Azure Academy progress is written under the same user ID so it appears on the user profile.
- System Design topics link to the matching Azure reference architecture lessons.

**Blog (`blog.msdevbuild.com`)**

- The blog keeps its own URLs and canonical tags. SEO value stays on the blog.
- The home page shows the latest articles and shorts, read from the blog's RSS or JSON feed at build time.
- Signed-in readers can bookmark articles. Bookmarks appear on their profile.
- Blog articles link to related System Design topics, and System Design topics link back to related articles.
- The shared JSON-LD entity graph (Person: Suthahar Jegatheesan, Organization: MSDEVBUILD) is identical on all subdomains.

## 8.5 User Profile Page

The profile is the user's home across MSDEVBUILD.

**Routes:**

| Route                 | Access         | Purpose                                   |
| --------------------- | -------------- | ----------------------------------------- |
| `/profile`            | Signed-in user | Edit own profile, settings, privacy       |
| `/u/{username}`       | Public         | Public profile, only fields the user made public |

**Profile content:**

- Display name, username, photo, headline, bio, location.
- Links: GitHub, LinkedIn, personal site.
- Skills and interests (used for recommendations).
- System Design progress (topics completed, quizzes passed).
- Azure Academy progress.
- Blog bookmarks and reading history.
- Projects and achievements (once those modules exist).
- Theme and email preferences.

**Privacy:**

- Public profile is **off by default**. The user opts in per section.
- The user can export their data and delete their account.
- Account deletion removes the Firebase user and all of their profile data.

**Data model (Firestore):**

```
users/{uid}                      # private: email, settings, preferences
users/{uid}/progress/{topicId}   # System Design and Azure Academy progress
users/{uid}/bookmarks/{postId}   # blog bookmarks
profiles/{username}              # public projection, written only by the backend
```

**Security rules (minimum):**

```
match /users/{uid}/{document=**} {
  allow read, write: if request.auth != null && request.auth.uid == uid;
}
match /profiles/{username} {
  allow read: if true;
  allow write: if false;   // backend only, after privacy filtering
}
```

Role checks (Mentor, Content Author, Administrator) use Firebase custom claims and are enforced on the backend, never only in the UI.

## 8.6 System Design Hub

`www.msdevbuild.com/system-design` is a structured, visual hub for system design, organised by topic.

**Topic groups:**

1. **Fundamentals.** Scalability, latency vs throughput, availability, CAP and PACELC, consistency models, back-of-the-envelope estimation.
2. **Building blocks.** DNS, load balancers, CDN, caching, API gateway, rate limiting, SQL vs NoSQL, replication, sharding, consistent hashing, message queues and streams, object storage, search.
3. **Architecture patterns.** Monolith vs microservices, event-driven architecture, CQRS, event sourcing, saga, circuit breaker, retries and idempotency, strangler fig.
4. **Reliability and operations.** Observability, SLOs, disaster recovery, multi-region, deployment strategies, chaos testing.
5. **Security design.** Authentication and authorization, OAuth and OIDC, secrets management, zero trust, multi-tenancy isolation.
6. **Case studies.** URL shortener, chat system, news feed, notification service, payment system, video streaming, ride-hailing, file storage, rate limiter, search autocomplete.
7. **AI system design.** RAG pipelines, LLM gateways, agent architectures, evaluation, cost and latency control, guardrails.
8. **Mobile and client design.** Offline-first sync, push notifications, MAUI and Flutter app architecture, API design for mobile.
9. **Azure mapping.** Each pattern mapped to Azure services, linking to Azure Academy.

**Standard topic page template:**

1. Problem statement.
2. Functional and non-functional requirements.
3. Capacity estimates.
4. High-level design (diagram).
5. Deep dives into components.
6. Trade-offs and alternatives.
7. Azure implementation.
8. Common interview questions.
9. Quick quiz (progress saved to the profile).
10. Related blog articles and next topics.

**Content rules:**

- Every diagram is produced through the shared draw.io pipeline and checked by looking at the rendered image.
- Every page passes the shared SEO, AEO and humanizer guards.
- Every page has a share image from the shared banner pipeline.
- Topics are tagged by group and level (Beginner, Intermediate, Advanced) so the hub can be filtered.
- Reading is public. Signing in adds progress tracking, quizzes and bookmarks.

## 8.7 Home Site Routes

```
/                       Home
/login                  Shared login (returnTo supported)
/profile                Own profile and settings
/u/{username}           Public profile
/system-design          System Design hub
/system-design/{group}  Topic group
/system-design/{group}/{topic}  Topic page
/discover, /learn, ...  Existing modules (Section 4)
→ azure.msdevbuild.com  Azure Academy
→ blog.msdevbuild.com   Blog and Knowledge Hub
```

## 8.8 Acceptance Criteria

- One brand-token change updates home, blog and Azure Academy after each site upgrades the UI package.
- A user signs in once on `www.msdevbuild.com` and is signed in on `blog` and `azure` without a second login.
- Signing out on any subdomain signs the user out on all of them.
- `/login?returnTo=` rejects URLs outside `*.msdevbuild.com`.
- A user can create, edit, publish and unpublish their profile, export their data, and delete their account.
- Public profiles show only the sections the user made public.
- Firestore rules deny reading or writing another user's `users/{uid}` data (verified with the Firebase emulator in CI).
- The System Design hub lists topics by group and level. Each topic page follows the template and passes the shared guards.
- The home page shows the latest blog posts from the blog feed, linking to canonical blog URLs.

## 8.9 Implementation Status (1 Dec 2026)

The home site is an Astro site in this repository, built on `@msdevbuild/config`, the shared package the blog and Azure Academy already use. Tokens, glass header, sign-in, one sign-in across sites (`sso.ts`), the bell, live activity and the profile editor are all reused from it, not copied.

| Route | Status |
| --- | --- |
| `/` | Built: hero with Nimbus and an "Ask Nimbus" bar, stats, the three sites, how it works, System Design preview, latest blog posts, community, FAQ (FAQPage schema), about |
| `/profile/` | Built: full-page editor for the shared private `profiles/{uid}`, plus the public profile (username with live availability, choose fields, preview, publish, update, take down) |
| `/u/{username}/` | Built: opt-in public profile, static at deploy (ProfilePage + Person schema), re-checked live; new profiles served by `404.astro` until the next build |
| `/u/` | Built: community list of public profiles |
| `/system-design/` | Built: 9 groups, 52 topics from `src/data/system-design.ts`; topic pages still to write |
| Ask Nimbus | Built: site guide on every page; FAQ first, then search over this site, System Design and the blog index (`/search-index.json`). No AI service, runs in the browser |
| SEO / AEO | Built: share image, Twitter/OG cards, entity graph, FAQPage, `robots.txt`, `llms.txt`, sitemap; `check-seo --dist --strict` passes |
| `/courses/` | Built: Coursera-style catalog of certification courses, simulations, guided projects, blog series and System Design tracks, from `azure.msdevbuild.com/catalog.json` and `blog.msdevbuild.com/series.json` (committed snapshots as fallback, `npm run sync:catalog`) |
| Ads and analytics | Built: AdSense (same publisher as the blog, `ads.txt`), display + multiplex units on home and courses; ad-free on profile, `/u/`, privacy, 404 and System Design (until topics are written). GA4 `G-VDEZG46KTH`, the property www already reports to |
| `/privacy/` | Forwards to the blog's privacy policy |

Public profiles use two new collections, `publicProfiles/{uid}` and `usernames/{name}`, with rules and 31 tests in `msdevbuild-admin` (`tests/rules/home.mjs`). **Deploy the rules (`npm run rules:deploy`) before the site**, or publishing a profile fails.

Before `www.msdevbuild.com` goes live, in this order:

1. **Azure and blog:** push `catalog.json.ts` (Azure) and `series.json.ts` (blog), so the catalog reads live data.
2. **`msdevbuild-admin`:** `npm run rules:deploy` (public profiles), then push (SSO origin `www`, `home` site, user delete cleanup).
3. **Firebase / Google Cloud:** add `www.msdevbuild.com` to Authorized domains and `https://www.msdevbuild.com/__/auth/handler` as a redirect URI; then `npm run auth-helper` here and commit `public/__/auth/`.
4. **This repo:** add a GitHub Pages deploy workflow (as on the blog: `FIREBASE_API_KEY` secret, daily rebuild for new public profiles), and `public/CNAME` with `www.msdevbuild.com`.
5. **Blogger move:** www is served by Blogger today. Redirect every old Blogger article URL (`/YYYY/MM/slug.html`) to its blog.msdevbuild.com article before DNS moves, or links and search traffic break.
6. **AdSense console:** Auto ads for the site (anchor on, vignette off), URL exclusions for `/profile/`, `/u/`, `/system-design/`; Privacy & messaging GDPR message covers www. Optionally create home-only ad units for separate reporting.
7. **Search Console:** submit `https://www.msdevbuild.com/sitemap-index.xml`; check the Blogger URLs show as redirected.

Still to build:

- System Design topic pages (52 are listed, none written yet); then remove `/system-design/` from `ADS.adFreePaths`.
- Self-service account deletion (today: contact form).
- Topic quiz progress saved to the profile (planned in 8.6).

---

# 9. User Roles and Permissions

Support the following roles.

| Role           | Permissions                                     |
| -------------- | ----------------------------------------------- |
| Guest          | Browse public lessons and resources             |
| Learner        | Lessons, playground, AI assistance and progress |
| Developer      | Advanced projects and development tools         |
| Mentor         | Guidance and project reviews                    |
| Content Author | Create and manage learning content              |
| Administrator  | Full platform administration                    |

Implement role-based access control.

Never rely only on frontend role checks. Enforce authorization on the backend.

---

# 10. User Dashboard

Every registered user should have a personalized dashboard.

Display:

- Welcome message.
- Current learning path.
- Continue learning.
- Recent experiments.
- Active projects.
- AI usage.
- Completed achievements.
- Recommended next steps.
- Skill progression.

The dashboard should focus on helping users take their next meaningful action.

---

# 11. Content Strategy and Community Growth

MSDEVBUILD must grow through valuable educational content.

### Content channels

**Website**

- Structured learning resources.
- Visual technical explanations.
- Interactive lessons.
- Engineering articles.

**Newsletter**

- Weekly technical knowledge.
- AI development updates.
- Architecture diagrams.
- Coding techniques.
- Project ideas.

**LinkedIn**

- Technical infographics.
- Industry engineering insights.
- Real-world development scenarios.

**YouTube**

- Short technical explainers.
- Build-along projects.
- AI development demonstrations.
- Architecture walkthroughs.

**GitHub**

- Open-source educational projects.
- Sample applications.
- Code examples.
- Learning repositories.

### Free education mission

Provide valuable free learning resources.

Allow voluntary contributions to help sustain educational content and make quality technology education accessible to more learners.

Do not make essential learning access dependent on donations.

---

# 12. Technical Architecture

The implementation should be modular, scalable, secure, and provider-independent.

## Suggested architecture

```
                    MSDEVBUILD
                         |
                    Web Frontend
                         |
                  Application API
                         |
       +-----------------+------------------+
       |                 |                  |
   User Service     Learning Service    Project Service
       |                 |                  |
       +-----------------+------------------+
                         |
                  AI Orchestration
                         |
          +--------------+--------------+
          |              |              |
       AI Model       Code Tools     AI Review
       Providers      Execution      Validation
          |              |              |
          +--------------+--------------+
                         |
                 Data and Storage
                         |
          +--------------+--------------+
          |              |              |
       Database       Object Storage   Cache
          |
       Analytics
```

## Suggested technology options

The final stack should be confirmed after assessing the existing MSDEVBUILD website and infrastructure.

| Layer          | Suggested technology                       |
| -------------- | ------------------------------------------ |
| Frontend       | React / Next.js                            |
| UI             | TypeScript and reusable design system      |
| Backend        | ASP.NET Core Web API                       |
| Database       | PostgreSQL or existing supported database  |
| Authentication | Firebase Authentication (shared SSO, see 8.3) |
| AI             | Provider-independent orchestration         |
| Code execution | Isolated container infrastructure          |
| File storage   | Azure Blob Storage or compatible storage   |
| Cache          | Redis                                      |
| Source control | GitHub API                                 |
| Hosting        | Azure or another suitable cloud            |
| Monitoring     | Application telemetry and error monitoring |

Do not migrate or replace existing infrastructure without first assessing the current implementation.

## Architecture principles

- Modular architecture.
- Clean separation of concerns.
- API-first design.
- Secure authentication.
- Role-based authorization.
- Scalable background jobs.
- Centralized logging.
- Error monitoring.
- Environment-based configuration.
- Automated testing.
- CI/CD pipelines.
- Infrastructure as code where appropriate.

---

# 13. Security Requirements

Security is mandatory.

Implement:

- Secure authentication.
- Authorization on every protected operation.
- Input validation.
- Output encoding.
- Protection against common web vulnerabilities.
- CSRF protection where applicable.
- Rate limiting.
- Secure secret management.
- Audit logging.
- Database access controls.
- Encrypted transport.
- Secure file uploads.
- AI prompt-injection protections.
- User data isolation.
- Backup and recovery.

### Code execution security

Untrusted code must execute in isolated environments.

Requirements:

- Container or equivalent sandbox isolation.
- CPU and memory quotas.
- Execution time limits.
- Restricted filesystem.
- Restricted network.
- Process limits.
- Cleanup after execution.
- Monitoring and abuse prevention.

Never expose execution infrastructure directly to arbitrary users.

---

# 14. Monetization Strategy

The core educational mission should remain accessible.

Potential revenue streams:

1. Free learning resources.
2. Premium AI development credits.
3. Advanced project environments.
4. Premium learning paths.
5. Professional assessments.
6. Mentorship programs.
7. Corporate learning subscriptions.
8. Sponsored educational content.
9. Voluntary contributions.

AI infrastructure and code execution have real operating costs. Introduce transparent usage limits and pricing where needed.

Do not compromise the free educational foundation.

---

# 15. Development Roadmap

## Phase 1 – Foundation

Priority: Build the core experience.

- Finalize brand identity.
- Implement homepage.
- Extract shared config, styles and tools into common packages.
- Implement Firebase authentication with single sign-on across subdomains.
- Build the user profile page.
- Launch the System Design hub with the Fundamentals and Building Blocks topics.
- Link Azure Academy and the blog through shared navigation.
- Create Discover.
- Create Learn.
- Build structured learning paths.
- Implement responsive UI.
- Build initial playgrounds.
- Create user dashboard.
- Establish analytics.

**Milestone:** A learner can discover, study, experiment, and track progress.

## Phase 2 – AI Integration

- AI learning assistant.
- Code explanation.
- Debugging assistant.
- AI project planning.
- Architecture assistant.
- Provider integration.
- Usage monitoring.
- Secure AI orchestration.

**Milestone:** AI becomes part of the learning and development workflow.

## Phase 3 – Real-World Projects

- Project catalogue.
- Project requirements.
- Guided development.
- GitHub integration.
- Code review.
- Testing workflows.
- Portfolio.
- Practical assessments.

**Milestone:** Users can complete and demonstrate real-world projects.

## Phase 4 – Advanced Development Environment

- Advanced AI agents.
- Multi-file development assistance.
- Cloud labs.
- Collaborative workspaces.
- Advanced architecture tools.
- Deployment workflows.
- Enterprise capabilities.

**Milestone:** MSDEVBUILD becomes a connected development environment.

---

# 16. Success Metrics

Measure product value through actual learner outcomes.

Initial planning targets:

| Metric                     | First-year target |
| -------------------------- | ----------------- |
| Registered learners        | 10,000            |
| Monthly active learners    | 3,000             |
| Playground users           | 1,500             |
| Projects started           | 1,000             |
| Projects completed         | 300               |
| Newsletter subscribers     | 5,000             |
| Monthly returning learners | 30%+              |

Key product metrics:

- Learning completion rate.
- Playground activation.
- Project completion rate.
- AI-assisted learning outcomes.
- Returning users.
- Successful project deployments.
- Portfolio creation.

Most important KPI:

**Number of learners who successfully build, understand, test, and demonstrate a working application using MSDEVBUILD.**

---

# 17. Development Rules for AI Coding Agents

Any AI agent or developer working on this repository must follow these rules.

1. Understand the existing repository before changing anything.
2. Inspect existing architecture, dependencies, and infrastructure.
3. Do not unnecessarily rewrite existing working features.
4. Follow consistent coding standards.
5. Use reusable components.
6. Maintain separation of concerns.
7. Never hardcode secrets.
8. Implement backend authorization.
9. Validate all user inputs.
10. Include error handling.
11. Add tests for important functionality.
12. Maintain accessibility.
13. Optimize performance.
14. Preserve existing SEO functionality.
15. Maintain backward compatibility where possible.
16. Document API contracts.
17. Document database changes.
18. Update README documentation.
19. Verify builds and tests before completing tasks.
20. Never claim a feature is implemented without verification.

### AI implementation workflow

Before implementation:

- Understand the requirement.
- Inspect the existing implementation.
- Identify dependencies.
- Propose a solution.
- Identify risks.
- Break work into manageable tasks.

During implementation:

- Work module by module.
- Reuse existing components.
- Maintain consistent architecture.
- Validate changes.

After implementation:

- Run tests.
- Validate functionality.
- Review security.
- Check responsiveness.
- Update documentation.
- Report completed and incomplete items.

---

# 18. Long-Term Vision

MSDEVBUILD should become a platform where a person can move from having no programming knowledge to becoming capable of building professional software solutions.

The platform should evolve with technology.

As AI changes software development, MSDEVBUILD should continuously adapt its learning content, tools, workflows, and engineering practices.

We are not building a collection of tutorials.

We are building an environment that develops people who can understand technology, think critically, engineer solutions, and build the future.

---

# Final Brand Identity

**MSDEVBUILD**

**The Next-Generation Development Environment**

**Learn. Think. Build.**

Our mission:

Make quality technology education accessible and help the next generation become confident creators of real-world software.

**Product principle:**

Don't just teach people how to write code. Help them understand, engineer, and build solutions that matter.

## **Recommended implementation order**

I recommend using this README as the master product specification, then creating separate technical specifications for each module rather than asking an AI coding agent to implement the entire platform at once.

**First milestone:** Build the homepage, Discover, Learn, and Playground as one cohesive experience. Then introduce AI Studio and the end-to-end project journey.
