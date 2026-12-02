import { useState } from "react";
import { Icon } from "./Icon";
import { useAppStore } from "@besto/state";

const ControlPanel = () => {
  const [query, setQuery] = useState("");
  const [radius, setRadius] = useState("10 mi");
  const [sort, setSort] = useState("Nearest Distance");
  const category = useAppStore((state) => state.storeCategory);
  const setCategory = useAppStore((state) => state.setStoreCategory);
  const categoryOptions = Array.from(new Set([
    "All Stores", "Grocery", "Pharmacy", "Electronics", "Fashion", "Food & Cafe", "Services",
    ...(category === "All Stores" ? [] : [category]),
  ]));
  const [openOnly, setOpenOnly] = useState(false);

  return (
    <section className="locator-controls panel">
      <label className="store-search">
        <Icon name="search" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search shop, category, road, or neighborhood..."
        />
        <kbd>/</kbd>
      </label>
      <div className="control-selects">
        <div className="radius-control">
          <span>Radius:</span>
          {["5 mi", "10 mi", "25 mi", "All"].map((value) => (
            <button
              key={value}
              className={radius === value ? "active" : ""}
              onClick={() => setRadius(value)}
            >
              {value}
            </button>
          ))}
        </div>
        <label className="sort-control">
          <span>Sort:</span>
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option>Nearest Distance</option>
            <option>Highest Rated</option>
            <option>Most Active</option>
          </select>
          <Icon name="unfold_more" />
        </label>
      </div>
      <div className="category-row">
        <div className="category-chips">
          {categoryOptions.map((name) => (
              <button
                key={name}
                className={category === name ? "active" : ""}
                onClick={() => setCategory(name)}
              >
                {name}
              </button>
            ))}
        </div>
        <label className="open-toggle">
          <span>Open Now Only</span>
          <input
            type="checkbox"
            checked={openOnly}
            onChange={(event) => setOpenOnly(event.target.checked)}
          />
          <i />
        </label>
      </div>
    </section>
  );
};

export default ControlPanel;
