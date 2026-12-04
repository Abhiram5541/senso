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
 * Rendered joined by commas, and omitted entirely while empty: a made-up
 * address on a compliance page is worse than none.
 */
export const REGISTERED_ADDRESS: readonly string[] = [
  "Sri Sahithi Vidya Petals, 105",
  "C9XJ+576, Street Number 1, Patrika Nagar",
  "HITEC City, Hyderabad, Telangana 500081",
];

/** General enquiries. */
export const CONTACT_EMAIL = "contact@5mcollective.com";

/** Privacy, correction and deletion requests. */
export const PRIVACY_EMAIL = "privacy@senso360.com";
