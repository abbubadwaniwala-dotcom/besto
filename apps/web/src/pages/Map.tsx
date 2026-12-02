import { useEffect, useMemo, useRef } from "react";
import L, { type Map as LeafletMap, type TileLayer } from "leaflet";
import "leaflet/dist/leaflet.css";
import { useDirectoryStores } from "../lib/api";
import { Icon } from "../components/Icon";
import Map from "../components/Map";
import { useAppStore } from "@besto/state";

const categories = [
  "All Stores",
  "Grocery",
  "Pharmacy",
  "Electronics",
  "Fashion",
  "Food & Cafe",
  "Services",
] as const;

type Store = {
  id: string;
  name: string;
  code: string;
  type: string;
  category: Exclude<(typeof categories)[number], "All Stores">;
  address: string;
  latitude: number;
  longitude: number;
  phone: string;
  hours: string;
  openNow: boolean;
  rating: number;
  reviews: number;
  features: string[];
  status: string;
  inventoryReadiness: number;
  currentFootfall: number;
  lockerHealth: string;
  distance: number;
};

function MapPage() {
  const { stores } = useDirectoryStores();
  const query = useAppStore((state) => state.storeQuery);
  const setQuery = useAppStore((state) => state.setStoreQuery);
  const category = useAppStore((state) => state.storeCategory);
  const setCategory = useAppStore((state) => state.setStoreCategory);
  const radius = useAppStore((state) => state.storeRadius);
  const setRadius = useAppStore((state) => state.setStoreRadius);
  const sort = useAppStore((state) => state.storeSort);
  const setSort = useAppStore((state) => state.setStoreSort);
  const openOnly = useAppStore((state) => state.openStoresOnly);
  const setOpenOnly = useAppStore((state) => state.setOpenStoresOnly);
  const selected =
    useAppStore((state) => state.selectedStoreId) || stores[0]?.id || "";
  const setSelected = useAppStore((state) => state.setSelectedStoreId);
  const view = useAppStore((state) => state.storeView);
  const setView = useAppStore((state) => state.setStoreView);
  const layer = useAppStore((state) => state.mapLayer);
  const setLayer = useAppStore((state) => state.setMapLayer);

  const visibleStores = useMemo(() => {
    const search = query.trim().toLowerCase();
    return stores
      .filter((store) => {
        const matchesSearch =
          !search ||
          `${store.name} ${store.address} ${store.code} ${store.category}`
            .toLowerCase()
            .includes(search);
        const matchesCategory =
          category === "All Stores" || store.category === category;
        const matchesRadius =
          radius === "All" || store.distance <= Number.parseInt(radius, 10);
        return (
          matchesSearch &&
          matchesCategory &&
          matchesRadius &&
          (!openOnly || store.openNow)
        );
      })
      .sort((a, b) =>
        sort === "Highest Rated"
          ? b.rating - a.rating
          : sort === "Most Active"
            ? b.currentFootfall - a.currentFootfall
            : a.distance - b.distance,
      );
  }, [stores, query, category, radius, sort, openOnly]);

  const activeStore =
    visibleStores.find((store) => store.id === selected) ??
    visibleStores[0] ??
    stores[0];
  useEffect(() => {
    if (
      visibleStores.length &&
      !visibleStores.some((store) => store.id === selected)
    )
      setSelected(visibleStores[0].id);
  }, [selected, visibleStores]);

  return (
    <div className="locator-page">
      <section className="locator-heading">
        <div className="locator-title">
          <div className="locator-kicker">
            <span>Geographic Operations</span>
            <b>•</b> Indore, Madhya Pradesh
          </div>
          <h1>Store Locator &amp; Retail Hub</h1>
          <p>
            Browse nearby shops around Indore. Distances are calculated from
            central Indore using store coordinates.
          </p>
        </div>
        <div className="locator-heading-actions">
          <div className="view-switch" aria-label="Store view">
            <button
              className={view === "list" ? "selected" : ""}
              onClick={() => setView("list")}
            >
              <Icon name="view_list" />
              List
            </button>
            <button
              className={view === "split" ? "selected" : ""}
              onClick={() => setView("split")}
            >
              <Icon name="splitscreen_left" />
              Map View
            </button>
          </div>
          <span className="sample-data-badge">{stores.length} locations</span>
        </div>
      </section>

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
            {categories.map((value) => (
              <button
                key={value}
                className={category === value ? "active" : ""}
                onClick={() => setCategory(value)}
              >
                {value}
                <span>{value === "All Stores" ? stores.length : stores.filter((store) => store.category === value || store.type === value).length}</span>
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


      <section
        className={`locator-content ${view === "list" ? "list-mode" : ""}`}
      >

        {view === "split" && activeStore && (
          <Map />
        )}
      </section>
    </div>
  );
}

function Metric({
  icon,
  label,
  value,
  note,
  color,
}: {
  icon: string;
  label: string;
  value: string;
  note: string;
  color: string;
}) {
  return (
    <article className="metric-card panel">
      <div className={`metric-icon ${color}`}>
        <Icon name={icon} />
      </div>
      <span className="metric-label">{label}</span>
      <div className="metric-value-row">
        <strong>{value}</strong>
        <small className={color === "green" ? "good" : ""}>{note}</small>
      </div>
    </article>
  );
}


export default MapPage;
