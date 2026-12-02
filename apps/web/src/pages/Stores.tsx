import { useEffect, useMemo, useRef, useState } from "react";
import L, { type Map as LeafletMap, type TileLayer } from "leaflet";
import "leaflet/dist/leaflet.css";
import { Icon } from "../components/Icon";
import { useAppStore } from "@besto/state";
import ControlPanel from "../components/ControlPanel";
import { useDirectoryStores } from "../lib/api";
import { useNavigate } from "react-router-dom";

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
  category: string;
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

export function Stores() {
  const { stores, loading, error } = useDirectoryStores();
  const navigate = useNavigate();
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
          category === "All Stores" || store.category === category || store.type === category;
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
        {/* <div className="locator-heading-actions">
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
          <span className="sample-data-badge">
            {loading ? "Loading directory…" : `${stores.length} locations`}
          </span>
        </div> */}
      </section>

      <ControlPanel />

      <section
        className={`locator-content ${view === "list" ? "list-mode" : ""}`}
      >
        <div className="store-directory">
          <div className="directory-heading">
            <div>
              <h2>{category === "All Stores" ? "Shops near Indore" : `${category} stores near Indore`}</h2>
              <span>{visibleStores.length} shown</span>
            </div>
            <small>Distances from central Indore</small>
          </div>
          <div className="store-list">
            {error ? <div className="empty-stores"><strong>Could not load stores</strong><span>{error}</span></div> : loading ? <div className="empty-stores">Loading stores…</div> : visibleStores.length ? (
              visibleStores
                .slice(0, 50)
                .map((store) => (
                  <StoreCard
                    key={store.id}
                    store={store}
                    selected={store.id === activeStore?.id}
                    onSelect={() => {
                      setSelected(store.id);
                      navigate(`/stores/${encodeURIComponent(store.id)}`);
                    }}
                  />
                ))
            ) : (
              <div className="empty-stores">
                <Icon name="location_off" />
                <strong>No stores found</strong>
                <span>Try a different search or filter.</span>
              </div>
            )}
          </div>
          {visibleStores.length > 50 && (
            <p className="list-limit-note">
              Showing the 50 closest matches. Use search or filters to narrow
              the 200-store directory.
            </p>
          )}
        </div>
      </section>

      <Telemetry stores={visibleStores.slice(0, 10)} />
    </div>
  );
}



function StoreCard({
  store,
  selected,
  onSelect,
}: {
  store: Store;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <article
      className={`store-card panel ${selected ? "selected" : ""}`}
      onClick={onSelect}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") onSelect();
      }}
      tabIndex={0}
    >
      <div className="store-card-top">
        <div>
          <div className="store-name-line">
            <h3>{store.name}</h3>
            <span className="store-code">{store.category}</span>
          </div>
          <p>{store.address}</p>
        </div>
        <div className="store-distance">
          <strong>
            <Icon name="near_me" />
            {store.distance.toFixed(1)} mi
          </strong>
          <small>
            {store.latitude.toFixed(5)}, {store.longitude.toFixed(5)}
          </small>
        </div>
      </div>
      <div className="store-facts">
        <span className={store.openNow ? "open-text" : "closed-text"}>
          <i />
          {store.openNow ? "Open now" : "Closed now"} · {store.hours}
        </span>
        <b>•</b>
        <span>
          <Icon name="star" /> <strong>{store.rating.toFixed(1)} / 10</strong> (
          {store.reviews})
        </span>
        <b>•</b>
        <span>{store.status}</span>
      </div>
      <div className="store-features">
        {store.features.map((feature) => (
          <span key={feature}>{feature}</span>
        ))}
      </div>
      <div className="store-actions">
        <a
          href={`tel:${store.phone}`}
          onClick={(event) => event.stopPropagation()}
        >
          <Icon name="call" />
          {store.phone}
        </a>
        <span className="inventory-note">
          Stock {store.inventoryReadiness}% · {store.currentFootfall} visits
        </span>
        <button
          className="directions"
          onClick={(event) => {
            event.stopPropagation();
            window.open(
              `https://www.openstreetmap.org/?mlat=${store.latitude}&mlon=${store.longitude}#map=17/${store.latitude}/${store.longitude}`,
              "_blank",
              "noopener,noreferrer",
            );
          }}
        >
          <Icon name="directions" />
          Directions
        </button>
      </div>
    </article>
  );
}

function Telemetry({ stores: telemetryStores }: { stores: Store[] }) {
  return (
    <section className="telemetry panel">
      <div className="telemetry-heading">
        <div>
          <span className="overline">Operations sample</span>
          <h2>Store Directory Details</h2>
          <p>
            Inventory, footfall, and contact details from the store directory.
          </p>
        </div>
        <button
          onClick={() => window.alert("Directory export is coming soon.")}
        >
          <Icon name="file_download" />
          Export
        </button>
      </div>
      <div className="telemetry-table-wrap">
        <table>
          <thead>
            <tr>
              <th>Shop</th>
              <th>Category</th>
              <th>Stock</th>
              <th>Daily Visits</th>
              <th>Locker Health</th>
              <th>Coordinates</th>
            </tr>
          </thead>
          <tbody>
            {telemetryStores.map((store) => (
              <tr key={store.id}>
                <td>{store.name}</td>
                <td>{store.category}</td>
                <td>{store.inventoryReadiness}%</td>
                <td>{store.currentFootfall}</td>
                <td>{store.lockerHealth}</td>
                <td>
                  {store.latitude.toFixed(5)}, {store.longitude.toFixed(5)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
