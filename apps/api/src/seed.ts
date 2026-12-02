import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { categories, db, reviews, stores, storeHours } from "@besto/database";

const dataDir = join(process.cwd(), "../../apps/web/src/data");
/** Reads one JSON seed asset from the web app's sample directory. */
const read = async <T>(name: string) => JSON.parse(await readFile(join(dataDir, name), "utf8")) as T;
type Category = { id: string; name: string; group: string; icon: string; tags: string[] };
type Review = { id: number; store_id: number; author: string; rating: number; comment: string; created_at: string };
type Store = { id: number; name: string; code: string; latitude: string; longitude: string; phone: string; openNow: boolean; rating: number; features: string[]; status: string; inventoryReadiness: number; currentFootfall: number; lockerHealth: string; category_code: string; address: { line1: string; locality: string; city: string; state: string; postal_code: string }; hours: { day: string; open: string; close: string }[]; reviews: number[] };

/** Imports sample categories, stores, hours, and linked reviews into Postgres. */
async function seed() {
const categoryRows = await read<Category[]>("categories.json");
const sourceStores = await read<Store[]>("data.json");
const sourceReviews = await read<Review[]>("reviews.json");
await db.insert(categories).values(categoryRows).onConflictDoNothing();
const linkedReviews = new Map(sourceReviews.map((review) => [review.id, review]));
const categoryTypes: Record<string, string> = { TOP023: "Grocery", TOP016: "Pharmacy", TOP020: "Electronics", TOP019: "Fashion", TOP004: "Food & Cafe", TOP024: "Services" };
for (const store of sourceStores) {
  const id = String(store.id);
  const ownReviews = store.reviews.map((reviewId) => linkedReviews.get(reviewId)).filter((review): review is Review => Boolean(review));
  const address = [store.address.line1, store.address.locality, store.address.city, store.address.state, store.address.postal_code].filter(Boolean).join(", ");
  await db.insert(stores).values({ id, code: store.code, name: store.name, categoryId: store.category_code, type: categoryTypes[store.category_code] ?? "Services", address, city: store.address.city, state: store.address.state, postalCode: store.address.postal_code, latitude: store.latitude, longitude: store.longitude, phone: store.phone, openNow: store.openNow, rating: String(store.rating), reviewCount: ownReviews.length, status: store.status, features: store.features, inventoryReadiness: Math.round(store.inventoryReadiness), currentFootfall: store.currentFootfall, lockerHealth: store.lockerHealth }).onConflictDoUpdate({ target: stores.id, set: { name: store.name, categoryId: store.category_code, type: categoryTypes[store.category_code] ?? "Services", address, latitude: store.latitude, longitude: store.longitude, phone: store.phone, openNow: store.openNow, rating: String(store.rating), reviewCount: ownReviews.length, features: store.features, status: store.status } });
  const daily = store.hours[0];
  if (daily) await db.insert(storeHours).values(Array.from({ length: 7 }, (_, dayOfWeek) => ({ storeId: id, dayOfWeek, opensAt: daily.open, closesAt: daily.close, closed: false }))).onConflictDoUpdate({ target: [storeHours.storeId, storeHours.dayOfWeek], set: { opensAt: daily.open, closesAt: daily.close, closed: false } });
  if (ownReviews.length) await db.insert(reviews).values(ownReviews.map((review) => ({ id: String(review.id), storeId: String(review.store_id), author: review.author, rating: String(review.rating), body: review.comment, createdAt: new Date(review.created_at) }))).onConflictDoNothing();
}
console.log(`Seeded ${categoryRows.length} categories and ${sourceStores.length} stores.`);
}
seed().catch((error: unknown) => { console.error(error); process.exitCode = 1; });
