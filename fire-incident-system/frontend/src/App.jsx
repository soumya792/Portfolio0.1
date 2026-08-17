import { Routes, Route, Outlet } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import BottomNavigation from "./components/BottomNavigation";

import Home from "./pages/Home";
import Assets from "./pages/Assets";
import AssetDetails from "./pages/AssetDetails";
import WorkOrders from "./pages/WorkOrders";
import WorkOrderDetails from "./pages/WorkOrderDetails";
import Timer from "./pages/Timer";
import Chat from "./pages/Chat";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Login from "./pages/Login";
import Register from "./pages/Register";

import "./App.css";

function AppLayout() {
  return (
    <div className="app-shell">
      <Sidebar />
      <div className="app-view">
        <Header />
        <div className="page-frame">
          <Outlet />
        </div>
        <BottomNavigation />
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      {/* Authentication (No layout shell) */}
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Main pages (Wrapped in AppLayout with Sidebar & Header) */}
      <Route element={<AppLayout />}>
        <Route path="/home" element={<Home />} />
        <Route path="/assets" element={<Assets />} />
        <Route path="/assets/:id" element={<AssetDetails />} />

        {/* Work Orders */}
        <Route path="/work-orders" element={<WorkOrders />} />
        <Route path="/work-orders/:id" element={<WorkOrderDetails />} />

        {/* Other pages */}
        <Route path="/timer" element={<Timer />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

export default App;