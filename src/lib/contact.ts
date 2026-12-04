/* ---------------------------------------------------------------------------
 * Who operates SENSO, and how to reach us.
 *
 * YouTube API Services Developer Policy III.A.2i requires an API Client to
 * publish contact information. It is defined once, here, because it appears in
 * two places that must never disagree — the public site footer and the privacy
 * policy — and because a reviewer who finds two different addresses has found
 * a worse problem than the one they were looking for.
 * ------------------------------------------------------------------------ */

/** The registered entity, as confirmed by Meta business verification. */
export const LEGAL_ENTITY = "5M COLLECTIVE SERVICES PRIVATE LIMITED";

/**
 * The registered office address, one line per line.
 *
 * TODO(contact): fill this in from the certificate of incorporation. Until it
 * is set, every surface omits the address block rather than printing a
 * placeholder — a made-up address on a compliance page is worse than none.
 */
export const REGISTERED_ADDRESS: readonly string[] = [];

/** General enquiries. */
export const CONTACT_EMAIL = "contact@5mcollective.com";

/** Privacy, correction and deletion requests. */
export const PRIVACY_EMAIL = "privacy@senso360.com";
