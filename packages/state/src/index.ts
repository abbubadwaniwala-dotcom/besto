import { create } from "zustand";


export interface AppState {
  settingsSaved: boolean;
  emailUpdates: boolean;
  compactCards: boolean;
  loginEmail: string;
  loginPassword: string;
  categoryQuery: string;
  categoryGroup: string;
  storeQuery: string;
  storeCategory: string;
  storeRadius: string;
  storeSort: string;
  openStoresOnly: boolean;
  selectedStoreId: string;
  storeView: "split" | "list";
  mapLayer: string;
  userLocation: { latitude: number; longitude: number } | null;
  locationStatus: "idle" | "requesting" | "granted" | "denied" | "unavailable";
  storeSliderOpen: boolean;
  setSettingsSaved: (saved: boolean) => void;
  setEmailUpdates: (enabled: boolean) => void;
  setCompactCards: (enabled: boolean) => void;
  setLoginEmail: (email: string) => void;
  setLoginPassword: (password: string) => void;
  setCategoryQuery: (query: string) => void;
  setCategoryGroup: (group: string) => void;
  setStoreQuery: (query: string) => void;
  setStoreCategory: (category: string) => void;
  setStoreRadius: (radius: string) => void;
  setStoreSort: (sort: string) => void;
  setOpenStoresOnly: (openOnly: boolean) => void;
  setSelectedStoreId: (storeId: string) => void;
  setStoreView: (view: "split" | "list") => void;
  setMapLayer: (layer: string) => void;
  setUserLocation: (location: { latitude: number; longitude: number } | null) => void;
  setLocationStatus: (status: AppState["locationStatus"]) => void;
  setStoreSliderOpen: (open: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  settingsSaved: false,
  emailUpdates: true,
  compactCards: false,
  loginEmail: "",
  loginPassword: "",
  categoryQuery: "",
  categoryGroup: "All categories",
  storeQuery: "",
  storeCategory: "All Stores",
  storeRadius: "10 mi",
  storeSort: "Nearest Distance",
  openStoresOnly: false,
  selectedStoreId: "",
  storeView: "split",
  mapLayer: "Standard",
  userLocation: null,
  locationStatus: "idle",
  storeSliderOpen: false,
  setSettingsSaved: (settingsSaved) => set({ settingsSaved }),
  setEmailUpdates: (emailUpdates) => set({ emailUpdates }),
  setCompactCards: (compactCards) => set({ compactCards }),
  setLoginEmail: (loginEmail) => set({ loginEmail }),
  setLoginPassword: (loginPassword) => set({ loginPassword }),
  setCategoryQuery: (categoryQuery) => set({ categoryQuery }),
  setCategoryGroup: (categoryGroup) => set({ categoryGroup }),
  setStoreQuery: (storeQuery) => set({ storeQuery }),
  setStoreCategory: (storeCategory) => set({ storeCategory }),
  setStoreRadius: (storeRadius) => set({ storeRadius }),
  setStoreSort: (storeSort) => set({ storeSort }),
  setOpenStoresOnly: (openStoresOnly) => set({ openStoresOnly }),
  setSelectedStoreId: (selectedStoreId) => set({ selectedStoreId }),
  setStoreView: (storeView) => set({ storeView }),
  setMapLayer: (mapLayer) => set({ mapLayer }),
  setUserLocation: (userLocation) => set({ userLocation }),
  setLocationStatus: (locationStatus) => set({ locationStatus }),
  setStoreSliderOpen: (storeSliderOpen) => set({ storeSliderOpen }),
}));
