import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/shell/legal-page";
import { LEGAL_ENTITY, REGISTERED_ADDRESS } from "@/lib/contact";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy"
      summary="What SENSO collects, where it comes from, how long it is kept, and how a creator can correct or remove it."
      updated="26 November 2026"
      sections={[
        {
          heading: "What is collected, and from where",
          body: (
            <>
              <p>
                Creator records are built from four kinds of source, in this order of
                authority: official platform APIs; accounts a creator has connected through
                OAuth; approved data providers; and permitted public web content. Every stored
                fact keeps its source, the time it was collected, and a confidence value.
              </p>
              <p>
                SENSO does not scrape private or platform-protected information, and does
                not use AI providers as a route to data a platform has not made available.
              </p>
            </>
          ),
        },
        {
          heading: "Connected accounts",
          body: (
            <>
              <p>
                When a creator connects an account, SENSO requests the narrowest scopes
                that allow it to read that creator&apos;s own statistics. Access tokens are
                encrypted at rest and are never sent to a browser.
              </p>
              <p>
                Audience demographics come only from connected professional accounts. They are
                visible to the creator and to SENSO reviewers — never to clients browsing
                a public profile, and never through the API.
              </p>
            </>
          ),
        },
        {
          heading: "YouTube API Services",
          body: (
            <>
              <p>
                SENSO uses YouTube API Services. By using SENSO you agree to be bound by the{" "}
                <a
                  href="https://www.youtube.com/t/terms"
                  className="rounded font-medium text-brand-ink underline underline-offset-2"
                  target="_blank"
                  rel="noreferrer"
                >
                  YouTube Terms of Service
                </a>
                , and Google&apos;s handling of any data it receives is governed by the{" "}
                <a
                  href="https://policies.google.com/privacy"
                  className="rounded font-medium text-brand-ink underline underline-offset-2"
                  target="_blank"
                  rel="noreferrer"
                >
                  Google Privacy Policy
                </a>
                .
              </p>
              <p>
                From the YouTube Data API, SENSO stores a channel&apos;s public profile and
                statistics, and for its recent uploads the video id, title, caption, publish
                time, hashtags, thumbnail URL and public counts. A creator who connects their
                own channel also grants read access to that channel&apos;s YouTube Analytics.
                Those authorized figures are shown to the creator who authorized them and to no
                one else: never to a brand, never in search, never in an export, and never
                through the SENSO API.
              </p>
              <p>
                A creator may revoke SENSO&apos;s access to their YouTube account at any time,
                either by disconnecting it inside their SENSO creator portal or through{" "}
                <a
                  href="https://security.google.com/settings/security/permissions"
                  className="rounded font-medium text-brand-ink underline underline-offset-2"
                  target="_blank"
                  rel="noreferrer"
                >
                  Google&apos;s security settings page
                </a>
                . Revoking stops authorized analytics refreshing immediately, and the stored
                tokens are discarded.
              </p>
            </>
          ),
        },
        {
          heading: "Google user data: what is accessed and how it is used",
          body: (
            <>
              <p>
                &ldquo;Google user data&rdquo; here means what SENSO receives when a creator
                connects their own YouTube channel through Google sign-in. SENSO requests two
                read-only scopes and nothing that can post, edit or delete.
              </p>
              <p>
                <strong>youtube.readonly</strong> — read once at connection to confirm which
                channel the signed-in Google account owns, so a creator can only verify a
                profile that is really theirs; then used to read that channel&apos;s own
                statistics and video list for their private creator portal. SENSO stores the
                channel id, the time of connection and the encrypted access tokens.
              </p>
              <p>
                <strong>yt-analytics.readonly</strong> — used to show the creator their own
                channel&apos;s daily views, watch time, average view duration and subscribers
                gained and lost for the last 28 days. These figures are fetched from Google
                when the creator opens the page, shown only to that creator, and are not
                stored.
              </p>
              <p>
                Google user data is used only to provide these features to the creator who
                authorized it. It is not used for advertising, is not used to develop, improve
                or train AI or machine-learning models, and is not sent to any AI provider.
              </p>
            </>
          ),
        },
        {
          heading: "Sharing, transfer and disclosure",
          body: (
            <>
              <p>
                SENSO does not sell, rent or trade personal data or Google user data, and does
                not share it with advertisers, data brokers or any other third party for
                their own purposes.
              </p>
              <p>
                Data is transferred to service providers only as far as they need it to run
                SENSO for us, under their own confidentiality and security terms:
              </p>
              <p>
                <strong>Hostinger</strong> hosts SENSO&apos;s servers and database (in India).
                All data SENSO holds, including Google user data and the encrypted tokens, is
                stored there.
              </p>
              <p>
                <strong>OpenAI</strong> classifies public content — titles, captions and
                thumbnails of posts that the platforms publish openly — to infer categories
                and brand safety. It never receives Google user data from a connected account,
                authorized analytics, access tokens or account credentials.
              </p>
              <p>
                <strong>Resend</strong> delivers account emails such as invitations and
                password resets; it receives only the recipient&apos;s email address and the
                message.
              </p>
              <p>
                A creator&apos;s authorized analytics are never shown to brands or other
                users, never included in search, comparisons or exports, and never returned
                by the SENSO API. SENSO discloses data to public authorities only where it is
                legally required to.
              </p>
            </>
          ),
        },
        {
          heading: "How data is protected",
          body: (
            <>
              <p>
                All traffic to SENSO is encrypted in transit with HTTPS, enforced with HTTP
                Strict Transport Security. OAuth access and refresh tokens are encrypted at
                rest with AES-256-GCM, are used only on SENSO&apos;s servers, and are never
                sent to a browser. Account passwords are stored only as salted scrypt hashes.
              </p>
              <p>
                Access is controlled by role-based permissions enforced on the server for
                every request, and each client organisation&apos;s data is isolated from every
                other. Access to the production server and database is limited to authorized
                SENSO staff, and the database is backed up nightly.
              </p>
            </>
          ),
        },
        {
          heading: "Cookies and device storage",
          body: (
            <>
              <p>
                SENSO sets one cookie. <code className="font-num text-[0.9em]">so_session</code>{" "}
                carries the signed session of a user who has signed in. It is first-party,
                HttpOnly, Secure and SameSite, and it is strictly necessary — without it there
                is no way to stay signed in. It is not used for advertising, profiling or
                tracking across other sites.
              </p>
              <p>
                SENSO writes nothing to localStorage or sessionStorage, and embeds no
                third-party analytics, advertising or tag-management script. No third party
                places, reads or recognises cookies or similar technology on your device or
                browser through this site.
              </p>
            </>
          ),
        },
        {
          heading: "Limited Use",
          body: (
            <p>
              SENSO&apos;s use and transfer of information received from Google APIs to any
              other app will adhere to the{" "}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                className="rounded font-medium text-brand-ink underline underline-offset-2"
                target="_blank"
                rel="noreferrer"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>
          ),
        },
        {
          heading: "Correction and removal",
          body: (
            <>
              <p>
                A creator can raise a correction request from their portal. A reviewer checks
                the underlying source rather than editing the number directly, because editing
                a value without correcting its source breaks the record&apos;s traceability.
              </p>
              <p>
                Creators may request removal of their profile. Disconnecting an account stops
                authorized analytics refreshing immediately.{" "}
                <Link href="/help/verification" className="rounded font-medium text-brand-ink underline underline-offset-2">
                  How verification works
                </Link>
              </p>
            </>
          ),
        },
        {
          heading: "Data deletion",
          body: (
            <>
              <p>
                Removing SENSO from a connected Instagram or YouTube account revokes the grant
                on both sides: the platform tells SENSO, and the stored token and the
                connection are deleted immediately. The creator&apos;s public profile is not
                deleted with them, because it was never read from the grant — it comes from
                the platforms&apos; public APIs, the same way an unconnected creator&apos;s
                does.
              </p>
              <p>
                To have the public profile removed as well, write to{" "}
                <a href="mailto:privacy@senso360.com" className="rounded font-medium text-brand-ink underline underline-offset-2">
                  privacy@senso360.com
                </a>{" "}
                with the account handle. A deletion request raised through Meta returns a
                confirmation code; quote it in that email and it will be matched to the
                request.
              </p>
            </>
          ),
        },
        {
          heading: "Retention",
          body: (
            <>
              <p>
                Historical snapshots are retained because the product&apos;s value depends on
                them — growth, consistency and anomaly detection are all comparisons against a
                creator&apos;s own past. Raw research artifacts and comment text are retained only
                as long as needed to produce the derived signals, then discarded.
              </p>
              <p>
                Stored YouTube metadata is kept inside the age its platform allows. Public
                statistics — views, likes and comment counts — and the scores SENSO derives
                from them are retained for up to 36 calendar months. Everything else read from
                the API, including video titles, captions and creator names, is re-read from
                YouTube on a rolling cycle: a stored copy that reaches 30 days old is refreshed
                from the API, or removed if the API no longer returns it, which is how SENSO
                learns that a video has been deleted or made private by its owner.
              </p>
            </>
          ),
        },
        {
          heading: "Who we are, and how to reach us",
          body: (
            <>
              <p>
                SENSO is operated by {LEGAL_ENTITY}.
              </p>
              <p>
                General enquiries:{" "}
                <a href="mailto:contact@5mcollective.com" className="rounded font-medium text-brand-ink underline underline-offset-2">
                  contact@5mcollective.com
                </a>
                . Privacy, correction and deletion requests:{" "}
                <a href="mailto:privacy@senso360.com" className="rounded font-medium text-brand-ink underline underline-offset-2">
                  privacy@senso360.com
                </a>
                .
              </p>
              {REGISTERED_ADDRESS.length > 0 && (
                <p>
                  Registered office:{" "}
                  {REGISTERED_ADDRESS.join(", ")}
                </p>
              )}
            </>
          ),
        },
      ]}
    />
  );
}
