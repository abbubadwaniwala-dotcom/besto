import { useCallback, useEffect, useMemo, useRef } from "react";
import L, { type Map as LeafletMap, type TileLayer } from "leaflet";
import { Link } from "react-router-dom";
import { useAppStore } from "@besto/state";
import { Icon } from "./Icon";
import { useDirectoryStores } from "../lib/api";

const INDORE = { latitude: 22.7196, longitude: 75.8577 };

export type MapStore = {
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

function Map() {
  const { stores, loading, error } = useDirectoryStores();
  // const selectedStoreId = useAppStore((state) => state.selectedStoreId);
  // const setSelectedStoreId = useAppStore((state) => state.setSelectedStoreId);
  // const mapLayer = useAppStore((state) => state.mapLayer);
  // const setMapLayer = useAppStore((state) => state.setMapLayer);
  const mapElement = useRef<HTMLDivElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const tileLayerRef = useRef<TileLayer | null>(null);
  const {
    selectedStoreId,
    setSelectedStoreId,
    mapLayer,
    setMapLayer,
    userLocation,
    locationStatus,
    setUserLocation,
    setLocationStatus,
    storeSliderOpen,
    setStoreSliderOpen,
  } = useAppStore();

  const storeCategory = useAppStore((state) => state.storeCategory);
  const categoryStores = useMemo(
    () =>
      stores.filter(
        (store) =>
          storeCategory === "All Stores" ||
          store.category === storeCategory ||
          store.type === storeCategory,
      ),
    [stores, storeCategory],
  );
  const selectedStore =
    categoryStores.find((store) => store.id === selectedStoreId) ??
    categoryStores[0] ??
    null;
  const visibleMapStores = useMemo(() => {
    const firstTwenty = categoryStores.slice(0, 20);
    if (!selectedStore) return firstTwenty;
    if (firstTwenty.some((store) => store.id === selectedStore.id))
      return firstTwenty;
    if (!categoryStores.some((store) => store.id === selectedStore.id))
      return firstTwenty;
    return [...firstTwenty.slice(0, 19), selectedStore];
  }, [categoryStores, selectedStore]);

  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setLocationStatus("unavailable");
      return;
    }

    setLocationStatus("requesting");
    setUserLocation(null);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setUserLocation({
          latitude: coords.latitude,
          longitude: coords.longitude,
        });
        setLocationStatus("granted");
      },
      (error) => {
        setLocationStatus(
          error.code === error.PERMISSION_DENIED ? "denied" : "unavailable",
        );
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 },
    );
  }, [setLocationStatus, setUserLocation]);

  useEffect(() => {
    requestLocation();
  }, [requestLocation]);

  useEffect(() => {
    if (!mapElement.current || mapRef.current) return;
    const map = L.map(mapElement.current, {
      center: [INDORE.latitude, INDORE.longitude],
      zoom: 12,
      scrollWheelZoom: true,
      zoomControl: false,
    });
    L.control.zoom({ position: "topright" }).addTo(map);
    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const tileSets: Record<string, { url: string; attribution: string }> = {
      Standard: {
        url: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
      },
      Terrain: {
        url: "https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png",
        attribution:
          'Map data: &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> · Map style: &copy; <a href="https://opentopomap.org">OpenTopoMap</a>',
      },
      Satellite: {
        url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        attribution: 'Tiles &copy; <a href="https://www.esri.com/">Esri</a>',
      },
    };
    tileLayerRef.current?.remove();
    const tileSet = tileSets[mapLayer];
    tileLayerRef.current = L.tileLayer(tileSet.url, {
      maxZoom: 19,
      attribution: tileSet.attribution,
    }).addTo(map);
  }, [mapLayer]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !selectedStore) return;
    const markers = visibleMapStores.map((store) => {
      const active = store.id === selectedStore.id;
      const markerContent = document.createElement("span");
      markerContent.className = `store-marker-content${active ? " active" : ""}`;

      const point = document.createElement("span");
      point.className = "store-marker-point";
      point.setAttribute("aria-hidden", "true");

      markerContent.append(point);
      const marker = L.marker([store.latitude, store.longitude], {
        title: `${store.name}, rated ${store.rating.toFixed(1)} out of 10`,
        alt: store.name,
        icon: L.divIcon({
          className: "store-marker-icon",
          html: markerContent,
          iconSize: [190, 34],
          iconAnchor: [9, 17],
        }),
        zIndexOffset: active ? 1000 : 0,
      }).addTo(map);
      marker.on("click", () => {
        setSelectedStoreId(store.id);
        setStoreSliderOpen(true);
      });
      return marker;
    });
    const userMarker = userLocation
      ? L.circleMarker([userLocation.latitude, userLocation.longitude], {
          radius: 9,
          color: "#fff",
          weight: 3,
          fillColor: "#e34f74",
          fillOpacity: 1,
          bubblingMouseEvents: false,
        })
          .addTo(map)
          .bindTooltip("Your location", {
            permanent: true,
            direction: "top",
            offset: [0, -8],
            className: "user-location-tooltip",
          })
      : null;
    const active = visibleMapStores.find(
      (store) => store.id === selectedStore.id,
    );
    if (active)
      map.flyTo(
        [active.latitude, active.longitude],
        Math.max(map.getZoom(), 12),
        { duration: 0.45 },
      );
    return () => {
      markers.forEach((marker) => marker.remove());
      userMarker?.remove();
    };
  }, [
    visibleMapStores,
    selectedStore?.id,
    setSelectedStoreId,
    userLocation,
    setStoreSliderOpen,
  ]);

  useEffect(() => {
    const map = mapRef.current;
    if (map && userLocation) {
      map.flyTo(
        [userLocation.latitude, userLocation.longitude],
        Math.max(map.getZoom(), 13),
        { duration: 0.8 },
      );
    }
  }, [userLocation]);

  useEffect(() => {
    const element = mapElement.current;
    const map = mapRef.current;
    if (!element || !map) return;
    let frame = 0;
    const resize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => map.invalidateSize({ pan: false }));
    };
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="map-panel panel">
      <div className="map-topline">
        <div>
          <span className="overline">Map</span>
        </div>
        <div className="map-status-group">
          <span className={`map-location-status ${locationStatus}`}>
            <Icon name="my_location" />
            {locationStatus === "requesting"
              ? "Finding you…"
              : locationStatus === "granted"
                ? "Your location"
                : locationStatus === "denied"
                  ? "Location blocked"
                  : locationStatus === "unavailable"
                    ? "Location unavailable"
                    : "Location off"}
          </span>
        </div>
      </div>
      <div className="map-canvas">
        <div
          ref={mapElement}
          className="leaflet-map"
          aria-label="Interactive map showing shops near Indore"
        />
        {!selectedStore && (
          <div className="map-empty-overlay" role="status">
            {loading ? "Loading stores…" : error || "No stores available to show."}
          </div>
        )}
        <div className="map-layer-picker">
          {["Standard", "Terrain", "Satellite"].map((value) => (
            <button
              key={value}
              className={mapLayer === value ? "active" : ""}
              onClick={() => setMapLayer(value)}
            >
              {value}
            </button>
          ))}
        </div>
        <button
          className="fetch-location-button"
          type="button"
          onClick={requestLocation}
          disabled={locationStatus === "requesting"}
          aria-label={locationStatus === "requesting" ? "Finding your location" : "Use my location"}
          title={locationStatus === "requesting" ? "Finding your location" : "Location"}
        >
          <Icon name="my_location" />
        </button>
        {storeSliderOpen && selectedStore && (
          <aside className="map-store-slider" aria-live="polite">
            <div className="map-store-slider-heading">
              <span className="map-store-category">
                {selectedStore.category}
              </span>
              <button
                type="button"
                aria-label="Close store details"
                onClick={() => setStoreSliderOpen(false)}
              >
                <Icon name="close" />
              </button>
            </div>
            <h3>{selectedStore.name}</h3>
            <div className="map-store-rating">
              <Icon name="star" />
              <strong>{selectedStore.rating.toFixed(1)} / 10</strong>
              <span>({selectedStore.reviews.toLocaleString()} reviews)</span>
              <b className={selectedStore.openNow ? "open" : "closed"}>
                {selectedStore.openNow ? "Open now" : "Closed"}
              </b>
            </div>
            <p className="map-store-address">{selectedStore.address}</p>
            <p className="map-store-summary">{selectedStore.status}</p>
            <Link
              className="map-store-details-link"
              to={`/stores/${selectedStore.id}`}
            >
              View store details <Icon name="arrow_forward" />
            </Link>
          </aside>
        )}
      </div>

      <div className="map-footer">
        <span>
          <i />
          Distance: straight-line from central Indore
        </span>
        <a
          href="https://www.openstreetmap.org/fixthemap"
          target="_blank"
          rel="noreferrer"
        >
          Report a map issue
        </a>
      </div>
    </div>
  );
}

export default Map;
