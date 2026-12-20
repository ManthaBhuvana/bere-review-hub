# Friday Reflection — setup and weekly routine

A new section of the site, next to Articles & Insights:

| Page | What it shows |
|---|---|
| `/friday-reflection` | This week's reflection in full, then the archive of earlier reflections |
| `/friday-reflection/<slug>` | One reflection: shareable page with its own title, share preview, previous/next |
| Homepage | The newest reflection (replaces the hand-coded block — no more code edits on Fridays) |
| Menu, footer, search, `sitemap.xml` | "Friday Reflection" link; each live reflection is added to the sitemap automatically |

Reflections are managed at **`/admin`** → *Friday Reflection*, with the same approval rules as articles:
only the Editor can approve, and an approved reflection appears by itself at **06:00 IST on its Friday**.

## One-time setup (5 minutes)

1. Merge this branch normally (no force-push — the repo is linked to Lovable). Vercel deploys it.
2. Supabase → **SQL Editor** → New query → paste all of **`supabase/friday-reflections.sql`** → **Run**.
   It creates the `reflections` table, its security rules, the preview function, and loads
   *Feedback or Professional Growth?* (Friday 18 December 2026) as already published. Safe to run again.
3. Open `/friday-reflection` — the reflection is there. Open `/admin` — it is listed under *Friday Reflection*.

4. Then paste and run **`supabase/friday-reflections-oct-dec-2026.sql`** the same way. It loads the eight
   earlier reflections (Fridays 23 October – 11 December 2026) as already published, each linked to the Monday
   article it follows. Safe to run again.

Until steps 2 and 4 are done, the site shows all nine reflections from a built-in copy, so nothing breaks.

### Reflections loaded so far

| Friday | Reflection | Follows the article |
|---|---|---|
| 23 Oct 2026 | From Training to Transformation | Why One-Day Teacher Training Rarely Transforms Classrooms |
| 30 Oct 2026 | Administering or Leading? | From School Administrator to Instructional Leader |
| 6 Nov 2026 | Observation or Inspection? | Classroom Observation: Inspection or Professional Growth? |
| 13 Nov 2026 | Experience or Expertise? | Experience Does Not Automatically Become Expertise |
| 20 Nov 2026 | Syllabus Completed. Learning Achieved? | From Completing the Syllabus to Building Competencies |
| 27 Nov 2026 | What Do Marks Really Tell Us? | Beyond Marks: What Student Assessments Should Reveal |
| 4 Dec 2026 | When Teachers Learn Together | Why Teachers Need to Learn Together |
| 11 Dec 2026 | From Policy to Practice | NEP 2020 and NCF-SE 2023: Closing the Implementation Gap |
| 18 Dec 2026 | Feedback or Professional Growth? | — |

These posts end with "A QUESTION FOR EDUCATORS / TEACHERS / SCHOOL LEADERS" instead of "This weekend …":
that heading goes in the *weekend prompt* field (shown above the question in *Pause & Reflect*).

## Every week

| When | Who | In `/admin` |
|---|---|---|
| By Wednesday | Developer | **New reflection** (dated next Friday 06:00 IST) → paste the LinkedIn post into *Paste the LinkedIn post* → **Fill the fields** → check → **Save** → **Send for approval** → copy **Preview link** to the Editor |
| By Thursday | Editor | Open the preview → **Approve & schedule** |
| Friday 06:00 IST | — | Live on the site, homepage and sitemap automatically |
| Friday | Editor | Post on LinkedIn with the reflection's link; optionally paste the LinkedIn post URL back into the reflection so the page shows "Discuss this on LinkedIn" |

**The paste-to-fill** splits the usual post format into fields: title line (`FRIDAY REFLECTION | …`),
opening lines, the "That is …" key insight, the "This weekend …" prompt, the question, the closing
thought and the hashtags. The signature, publication name and motto are dropped because the page adds
them. Wording is kept exactly; only an ALL-CAPS title is changed to normal capitals.

Optional fields: *Follows on from article* (adds "Read this week's article"), *LinkedIn post URL*,
*Share image* (1200 × 630; otherwise the site's standard share image is used), *Meta description*.

## Tested

- SQL run twice on PostgreSQL with Supabase-style roles after `articles-programme.sql` and
  `security-hardening.sql`. 11 checks passed: the public sees only approved reflections whose date has
  passed, can't read preview tokens or write anything; only the Editor can approve; a developer's edit
  to an approved reflection sends it back for approval with a new preview link; approval stamps can't be forged.
- `npm run build`, TypeScript and ESLint pass. Pages checked at 390 px and 1366 px with no sideways scrolling,
  and the menu checked from 1024 to 1920 px with the logo never cut off.
