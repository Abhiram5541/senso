# Draft reply — YouTube API Services compliance review

**Thread:** "YouTube API Services: Thank you for your submission"
**Reply to:** youtube-disputes+3dvbubk3v6nq81n@google.com (reply-all keeps contact@5mcollective.com)
**Their message:** Fri 27 Nov, 6:53 PM — resolutions due within 7 business days (≈ Tue 8 Dec)
**Attachment reviewed:** 5Mcollective_ ToS Violations Report V.1.pdf (3 pages)

## Cloud Console findings (checked 4 Dec)

| Project | Number | YouTube Data API | Credentials |
| --- | --- | --- | --- |
| senso (senso-514205) | **638217531485** | enabled, restricted API key (9 Nov) | Web client `638217531485-6og5…` |
| 5mcollective (mcollective) | **288596108127** | **enabled, serving traffic** (200s at 0.00028/s over 30 days ≈ 25 calls/day) | Web client "Socira web" `288596108127-vglr…` |
| My Project (arctic-rite-512310-p9) | 41910940256 | not enabled | Desktop client "5MC desktop" |
| *unidentified* | **768224189551** | unknown — **this account cannot access the project** | `768224189551-dr2o3df…` sits in local `.env.local` |

Two things to settle before sending:

1. **768224189551.** Its OAuth client is in this repo's `.env.local`, so a developer
   has been running SENSO against a project the company account cannot even open.
   Identify it (whose account?) and either disclose it or delete the client and the
   env entry. Replying "one project" while that client exists is the kind of thing
   that gets found later.
2. **Registered address** for the contact block — the entity name is confirmed
   (5M COLLECTIVE SERVICES PRIVATE LIMITED, from Meta business verification, 25 Nov)
   but no postal address is recorded anywhere in the repo.

---

## Reply body

Hello,

Thank you for the report. Taking each item in the order it appears.

**III.D.1c — Confirm: multiple project numbers**

The API Client under review — SENSO — uses a single Google Cloud project:
**638217531485 (senso-514205)**. That project holds the YouTube Data API key and the
OAuth client the application runs on, and it is the only project through which SENSO
calls the YouTube Data API.

For completeness, our company holds one other project with the YouTube Data API
enabled: **288596108127 (project id `mcollective`)**. It belongs to a separate product
and is not part of the SENSO API Client; its current usage is roughly 25 calls a day.
[If unused: We are disabling the API on that project. / If used: it will be submitted
separately as its own API Client.]

[OPTIONAL, only if 768224189551 is ours:
A third project, **768224189551**, holds an OAuth client that was used during early
development. It carries no production traffic; the client has been deleted.]

**III.A.2g — Privacy policy does not disclose device storage and access**

Accepted. The policy is being updated with a "Cookies and device storage" section
stating what is factually the case today:

- SENSO sets one first-party cookie, `so_session`, which carries the signed session for
  an authenticated user. It is HttpOnly, Secure and SameSite, and is strictly necessary
  for sign-in. It is not used for advertising, profiling or cross-site tracking.
- SENSO writes nothing to localStorage or sessionStorage.
- SENSO embeds no third-party analytics, advertising or tag-management script, so no
  third party places, reads or recognises cookies or similar technology on a user's
  device through our property.

We will confirm here when the updated policy is live, with the URL.

**III.A.2i — API Client does not provide Contact Information**

Accepted. Contact information is being published in the public site footer and in the
privacy policy, reachable without signing in:

- Legal entity: 5M COLLECTIVE SERVICES PRIVATE LIMITED
- Registered address: [POSTAL ADDRESS]
- General contact: contact@5mcollective.com
- Privacy and data requests: privacy@senso360.com

We will confirm here when it is live, with the URL.

**III.E.4a-g — Confirm: how often API Data is refreshed, updated or deleted**

This is an automated daily job, not a manual process.

- *Public statistics* (views, likes, comment counts) are refreshed daily and retained
  for at most 36 calendar months, per the derived-data allowance.
- *All other API Data* — video titles, descriptions, hashtags, thumbnails, channel
  titles and descriptions, creator names — is held under the 30-day rule. A stored row
  is re-read from `videos.list` once it reaches 25 days old, deliberately early so a
  slow day cannot put a row past 30. Nothing is permitted to exceed 30 days without
  being refreshed from the API or removed.
- *Deletion.* The same pass is how we learn a video was deleted or made private: an id
  the API no longer returns has its stored row removed. A pass in which an unusually
  large share of ids come back absent keeps its refreshes and abandons its deletions —
  a restricted key or a region block is indistinguishable from mass deletion except by
  volume, and we would rather be a day late than delete a creator's data because of a
  malformed request.
- *Authorised data.* When a creator disconnects their channel, their OAuth tokens and
  the analytics read under that grant are deleted immediately. Tokens are encrypted at
  rest and are never sent to a browser.
- *On request.* Deletion requests to privacy@senso360.com are honoured.

**III.E.4h — Independently calculated or derived metrics**

We understand the concern and are making changes rather than only arguing the point.
First, what is factually true of the figures in your screenshots, because it bears on
the remedy:

Every one of them is computed by us from the public statistics `videos.list` and
`channels.list` return, and every one is attributed to SENSO on screen rather than
presented as a YouTube figure. The health score is labelled "SENSO Health" and is a
deterministic, versioned formula whose components are stored and shown; clicking any
figure opens a panel naming the API endpoint it came from, when it was collected and
how it was derived. None of it is presented as, or substituted for, YouTube Analytics,
and none of it is offered as an alternative source of YouTube data — a customer cannot
read a view count, a like count or a subscriber count from SENSO that did not come from
your API, labelled as such.

That said, we accept that attribution alone does not settle III.E.4h, and we are
changing three things:

1. **Retiring the "Performance index" column** — views expressed as a multiple of a
   creator's own median. It is the figure that most reads as a new metric rather than a
   presentation of your data, and it is being removed from the product.
2. **Explicit non-YouTube labelling on every remaining derived figure.** Health, data
   confidence and engagement rate will each carry a visible "calculated by SENSO — not
   a YouTube metric" marker at the point of display, not only inside the provenance
   panel.
3. **The API-native values shown alongside.** Wherever a derived figure appears, the
   public statistics it was computed from are shown with it, so the YouTube data is
   never displaced by our interpretation of it.

If, after these changes, you consider any remaining figure non-compliant, tell us which
and we will remove it. We would rather be told now than discover it at the next review.

**Timing**

[DATE] for the privacy policy and contact information, [DATE] for the product changes.
We will reply here as each lands.

Thank you,
Rahul Vithala
5M COLLECTIVE SERVICES PRIVATE LIMITED

---

## Work this reply commits us to

Built and verified 4 Dec — types, lint, 252 unit tests and a production build all pass,
and each surface was checked running.

| Item | Where | Status |
| --- | --- | --- |
| "Cookies and device storage" section | `src/app/(public)/privacy/page.tsx` | **done** |
| "Who we are, and how to reach us" section | same | **done** — address pending |
| Contact block in the site footer | `src/components/shell/marketing-chrome.tsx` | **done** — address pending |
| Shared contact constants | `src/lib/contact.ts` (new) | **done** |
| Remove "Performance index" | profile content table, creator portal, marketing dossier | **done** |
| `DerivedNote` takes custom wording | `src/components/intelligence/score.tsx` | **done** |
| Note on dashboard health, engagement, confidence | `src/app/(client)/dashboard/page.tsx` | **done** |
| Note on profile health, engagement, confidence | `src/components/profile/profile-bento.tsx` | **done** |
| Note on discovery cards and table | `src/components/discovery/result-{cards,table}.tsx` | **done** |
| Median views shown beside engagement rate | `profile-bento.tsx` | **done** |
| Likes shown where the index used to be | creator portal, marketing dossier | **done** |
| Fill `REGISTERED_ADDRESS` | `src/lib/contact.ts` | **blocked on you** |
| Delete the `768224189551` client + env entry | `.env.local`, Cloud Console | **blocked on you** |
| Disable YouTube Data API on `288596108127` if unused | Cloud Console | **blocked on you** |

Two notes on what was *not* changed:

- The dashboard's median engagement wore a green **observed** badge. Engagement rate is
  derived, not observed, so it now reads **calculated** — that badge was the clearest
  single instance of the thing III.E.4h objects to.
- `performanceIndex` is still computed in the repository and still in the profile
  contract, but is no longer rendered on any surface and was never exposed by the public
  v1 API. Nothing offers it to anyone. Removing the field itself is a separate tidy-up.

## Separately — not part of this reply

- **The Nov 10 removal.** YouTube removed "SENSO — YouTube API OAuth scope
  demonstration" under the *harassment* policy, for sharing personally identifiable
  information — almost certainly the sign-in credentials shown on screen. That mail is
  from no-reply@youtube.com; the appeal is in YouTube Studio, not by email. It is also
  why the OAuth team said they could not access the video link. The replacement
  (youtu.be/qfA7S3ElA-8) shows demo credentials too and should be checked before anyone
  links it again.
- **Google OAuth verification is approved** (26 Nov) for `youtube.readonly` on
  638217531485. No reply needed.
- **Meta.** Nothing in the mailbox needs a reply — only login alerts and verification
  codes. The App Review itself is live on the dashboard (app `1041429035188388`,
  submitted 24 Nov, decision ~14 Dec, 0 required actions), per
  `docs/google-replies-draft.md`.
