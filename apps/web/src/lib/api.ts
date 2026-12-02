import { useQuery } from "@tanstack/react-query";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:3001/api").replace(/\/$/, "");

export async function api<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options?.headers },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || `API request failed (${response.status})`);
  }
  return response.json() as Promise<T>;
}

export type DirectoryStore = {
  id: string; name: string; code: string; type: string; category: string;
  address: string; latitude: number | string; longitude: number | string;
  phone: string | null; hours: string; openNow: boolean; rating: number | string;
  reviews: number; features: string[]; status: string; inventoryReadiness: number;
  currentFootfall: number; lockerHealth: string; distance: number;
};

export type DirectoryStoreView = Omit<DirectoryStore, "latitude" | "longitude" | "rating" | "distance" | "phone"> & {
  latitude: number;
  longitude: number;
  rating: number;
  distance: number;
  phone: string;
};

const INDORE = { latitude: 22.7196, longitude: 75.8577 };

function distanceInMiles(latitude: number, longitude: number) {
  const radians = (degrees: number) => (degrees * Math.PI) / 180;
  const dLat = radians(latitude - INDORE.latitude);
  const dLon = radians(longitude - INDORE.longitude);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(radians(INDORE.latitude)) * Math.cos(radians(latitude)) * Math.sin(dLon / 2) ** 2;
  return (6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))) / 1.609344;
}

export function useDirectoryStores() {
  const query = useQuery({ queryKey: ["directory", "stores"], queryFn: () => api<DirectoryStore[]>("/stores?limit=500") });
  const stores = (query.data ?? []).map((store) => {
          const latitude = Number(store.latitude);
          const longitude = Number(store.longitude);
          return { ...store, latitude, longitude, rating: Number(store.rating), phone: store.phone ?? "", distance: distanceInMiles(latitude, longitude) };
        });
  return { stores, loading: query.isPending, error: query.error instanceof Error ? query.error.message : "" };
}
