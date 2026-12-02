/** Converts stored category codes into labels used by the web and admin clients. */
const categoryLabel: Record<string, string> = {
  TOP023: "Grocery", TOP016: "Pharmacy", TOP020: "Electronics",
  TOP019: "Fashion", TOP004: "Food & Cafe", TOP024: "Services",
};

/** Maps a database store row and optional hours into the API's client-facing shape. */
export function presentStore(row: Record<string, any>, hours: string[] = []) {
  return {
    ...row,
    latitude: Number(row.latitude),
    longitude: Number(row.longitude),
    rating: Number(row.rating),
    category: categoryLabel[row.category_id] ?? "Services",
    openNow: Boolean(row.open_now),
    hours: hours.join(", ") || "See store for hours",
    reviews: Number(row.review_count),
  };
}

/** Renames preference columns from database snake_case to the API's camelCase. */
export function presentPreferences(row: Record<string, any> | undefined) {
  return row ? {
    emailUpdates: row.email_updates,
    weeklySummary: row.weekly_summary,
    compactCards: row.compact_cards,
    defaultLocation: row.default_location,
  } : null;
}

/** Limits and formats a database user row before it is returned to a client. */
export function presentUser(row: Record<string, any>) {
  return {
    id: row.id,
    authId: row.auth_id,
    name: row.name,
    email: row.email,
    avatarUrl: row.avatar_url,
    role: row.role,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
