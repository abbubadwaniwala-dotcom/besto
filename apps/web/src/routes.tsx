import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { Sidebar } from "./components/Sidebar";
import { Navbar } from "./components/Navbar";
import Home from "./pages/Home";
import { Stores } from "./pages/Stores";
import Categories from "./pages/Categories";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";
import MapPage from "./pages/Map";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import StoreDetails from "./pages/StoreDetails";

function DashboardLayout() {
  const location = useLocation();
  let authenticated = false;
  try {
    const session = JSON.parse(
      localStorage.getItem("besto.supabase.session") ?? "null",
    );
    authenticated = Boolean(
      session?.access_token && session.expires_at > Date.now(),
    );
  } catch {
    authenticated = false;
  }
  const accountPage = location.pathname === "/profile" || location.pathname === "/settings";
  if (!authenticated && accountPage) {
    return <Navigate to="/login" replace />;
  }
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-column">
        <Navbar />
        <main className="dashboard">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/stores" element={<Stores />} />
            <Route path="/stores/:storeId" element={<StoreDetails />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

export function Router() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/*" element={<DashboardLayout />} />
    </Routes>
  );
}
