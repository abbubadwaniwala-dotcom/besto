import storeData from "./data.json";
import categories from "./categories.json";
import categoryIcons from "./category-icons.json";
import reviews from "./reviews.json";

const categoryByCode = new Map(categories.map((category) => [category.id, category]));
const iconById = new Map(categoryIcons.map((icon) => [icon.id, icon]));
const reviewById = new Map(reviews.map((review) => [review.id, review]));
const displayCategory: Record<string, "Grocery" | "Pharmacy" | "Electronics" | "Fashion" | "Food & Cafe" | "Services"> = {
  TOP023: "Grocery", TOP016: "Pharmacy", TOP020: "Electronics",
  TOP019: "Fashion", TOP004: "Food & Cafe", TOP024: "Services",
};

export const stores = storeData.map((store) => {
  const address = store.address;
  const linkedReviews = store.reviews.map((id) => reviewById.get(id)).filter(Boolean);
  const category = categoryByCode.get(store.category_code);
  const categoryIcon = iconById.get(store.category_icon);
  return {
    ...store,
    id: String(store.id),
    category: displayCategory[store.category_code] ?? "Services",
    type: category?.name ?? "Services",
    address: [address.line1, address.locality, address.city, address.state, address.postal_code]
      .filter(Boolean).join(", "),
    latitude: Number(store.latitude),
    longitude: Number(store.longitude),
    hours: store.hours.map(({ open, close }) => `${open}–${close}`).join(", "),
    rating: store.rating,
    reviews: linkedReviews.length,
    reviewRecords: linkedReviews,
    categoryIcon: categoryIcon?.svg_symbol ?? "",
  };
});
