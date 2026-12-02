import { useMemo } from "react";
import { Icon } from "../components/Icon";
import { api } from "../lib/api";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useAppStore } from "@besto/state";

type Category = {
  id: string;
  name: string;
  group: string;
  icon: string;
  tags: string[];
};
export default function Categories() {
  const categoriesQuery = useQuery({
    queryKey: ["directory", "categories"],
    queryFn: () => api<Category[]>("/categories"),
  });

  console.log(categoriesQuery);

  const categories = categoriesQuery.data ?? [];
  const loading = categoriesQuery.isPending;
  const error =
    categoriesQuery.error instanceof Error ? categoriesQuery.error.message : "";
  const navigate = useNavigate();
  const query = useAppStore((state) => state.categoryQuery);
  const group = useAppStore((state) => state.categoryGroup);
  const setQuery = useAppStore((state) => state.setCategoryQuery);
  const setGroup = useAppStore((state) => state.setCategoryGroup);
  
  const shown = useMemo(() => {
    const search = query.trim().toLowerCase();
    return categories.filter(
      (category: Category) =>
        (group === "All categories" || category.group === group) &&
        (!search ||
          `${category.name} ${category.group} ${category.id}`
            .toLowerCase()
            .includes(search)),
    );
  }, [categories, query, group]);

  return (
    <div className="locator-page">
      <section className="locator-heading">
        <div className="locator-title">
          <div className="locator-kicker">
            <span>Product directory</span>
            <b>•</b> Browse the catalog
          </div>
          <h1>Categories</h1>
          <p>
            Explore products and services across{" "}
            {/* {categories.length.toLocaleString()}  */}
            <strong className="category-total">
              {categories.length.toLocaleString()}
            </strong>
            categories.
          </p>
        </div>
      </section>

      <section className="category-browser panel">
        <label className="store-search">
          <Icon name="search" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search categories ..."
            aria-label="Search categories"
          />
          <kbd>/</kbd>
        </label>

        <div className="directory-heading category-results-heading">
          <div>
            <h2>{group === "All categories" ? "All categories" : group}</h2>
            <span>{shown.length.toLocaleString()} results</span>
          </div>
        </div>
        {error ? (
          <div className="empty-stores">
            <strong>Could not load categories</strong>
            <span>{error}</span>
          </div>
        ) : loading ? (
          <div className="empty-stores">Loading categories…</div>
        ) : shown.length ? (
          <div className="category-grid">
            {shown.map((category: Category, index) => (
              <article
                className="category-card panel"
                key={category.id}
                onClick={() => {
                  useAppStore.getState().setStoreCategory(category.name);
                  navigate("/");
                }}
              >
                <span className={`category-art art-${index % 6}`}>
                  <svg aria-hidden="true" viewBox="0 0 32 32">
                    <use href={`/category-icons.svg#${category.icon}`} />
                  </svg>
                </span>
                <div>
                  {/* <span className="category-group-label">{category.group}</span> */}
                  <h3>{category.name}</h3>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-stores">
            <Icon name="search_off" />
            <strong>No categories found</strong>
            <span>Try another search or category group.</span>
          </div>
        )}
      </section>
    </div>
  );
}
