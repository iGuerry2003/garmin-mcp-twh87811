// Fields Garmin returns that Claude doesn't need and that identify you or where you live:
// - the owner's name, IDs and photo URLs on activities
// - the profile block (userInfoDto) and profile IDs on activity details and profile settings
// - GPS start/end points (often your front door)
// Matching ignores case, because Garmin mixes styles (fullName, fullname, userProfilePK…).
const DROP_KEYS = [
  /^owner/i,
  /^(userProfilePk|userProfileId|userId)$/i,
  /^(userInfoDto|fullName|displayName)$/i,
  /^profileImageUrl/i,
  /(Latitude|Longitude)$/i,
  /^(polyline|geoPolylineDTO)$/i,
];

const isPersonal = (key: string) => DROP_KEYS.some((pattern) => pattern.test(key));

/** Returns a copy of `value` without the personal fields above, at any depth. */
export function scrub(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(scrub);
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) if (!isPersonal(k)) out[k] = scrub(v);
    return out;
  }
  return value;
}
