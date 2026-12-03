
import React from "react";
import {
  HashRouter,
  Routes,
  Route,
  NavLink,
  Navigate,
  Outlet,
  useLocation,
  Link,
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Resources from "./pages/Resources";
import MyBookings from "./pages/MyBookings";
import Calendar from "./pages/Calendar";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";
import ResourceDetails from "./pages/ResourceDetails";
import BookResource from "./pages/BookResource";

// All main pages share this layout and navigation.
function MainLayout() {
  const location = useLocation();

  const navItems = [
    { label: "Dashboard", path: "/", icon: "🏠" },
    { label: "Resources", path: "/resources", icon: "🏢" },
    { label: "My Bookings", path: "/bookings", icon: "📅" },
    { label: "Calendar", path: "/calendar", icon: "🗓️" },
    { label: "Notifications", path: "/notifications", icon: "🔔" },
    { label: "Profile", path: "/profile", icon: "👤" },
    { label: "Settings", path: "/settings", icon: "⚙️" },
  ];

  return (
    <div className="app-shell">
      <aside className="app-sidebar">
        <div className="app-brand">
          <span className="brand-icon">🎓</span>
          <div>
            <h2>Smart Campus</h2>
            <small>Resource Booking</small>
          </div>
        </div>

        <nav className="app-navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <Link to="/resources" className="quick-book-link">
            + Book a Resource
          </Link>
        </div>
      </aside>

      <div className="app-main">
        <header className="app-header">
          <div>
            <h3>Smart Campus Resource Booking</h3>
            <small>{location.pathname}</small>
          </div>

          <Link to="/profile" className="profile-link">
            My Profile
          </Link>
        </header>

        <main className="app-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function NotFound() {
  return (
    <div className="not-found">
      <h2>Page not found</h2>
      <p>The page you requested does not exist.</p>
      <Link to="/">Return to Dashboard</Link>
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <style>{`
        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Arial, Helvetica, sans-serif;
          background: #f4f6fb;
          color: #1f2937;
        }

        .app-shell {
          display: flex;
          min-height: 100vh;
        }

        .app-sidebar {
          width: 250px;
          flex-shrink: 0;
          background: #172554;
          color: white;
          display: flex;
          flex-direction: column;
          padding: 22px 14px;
        }

        .app-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 10px 28px;
        }

        .brand-icon {
          font-size: 30px;
        }

        .app-brand h2 {
          margin: 0;
          font-size: 18px;
        }

        .app-brand small {
          display: block;
          margin-top: 4px;
          color: #cbd5e1;
        }

        .app-navigation {
          display: flex;
          flex-direction: column;
          gap: 7px;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 13px 14px;
          border-radius: 9px;
          color: #dbeafe;
          text-decoration: none;
          transition: background 0.15s;
        }

        .nav-item:hover {
          background: #263a70;
        }

        .nav-item.active {
          background: #3b82f6;
          color: white;
        }

        .sidebar-footer {
          margin-top: auto;
          padding: 18px 6px 0;
        }

        .quick-book-link {
          display: block;
          text-align: center;
          padding: 12px;
          border-radius: 9px;
          background: #ffffff;
          color: #1d4ed8;
          font-weight: 600;
          text-decoration: none;
        }

        .app-main {
          min-width: 0;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .app-header {
          min-height: 76px;
          background: white;
          border-bottom: 1px solid #e5e7eb;
          padding: 16px 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .app-header h3 {
          margin: 0;
          font-size: 18px;
        }

        .app-header small {
          display: block;
          margin-top: 5px;
          color: #64748b;
        }

        .profile-link {
          color: #2563eb;
          text-decoration: none;
          font-weight: 600;
        }

        .app-content {
          padding: 26px;
          flex: 1;
          min-width: 0;
        }

        .not-found {
          background: white;
          border-radius: 12px;
          padding: 28px;
        }

        .not-found a {
          color: #2563eb;
        }

        @media (max-width: 760px) {
          .app-shell {
            flex-direction: column;
          }

          .app-sidebar {
            width: 100%;
            padding: 12px;
          }

          .app-brand {
            padding: 5px 8px 14px;
          }

          .app-navigation {
            flex-direction: row;
            overflow-x: auto;
            padding-bottom: 6px;
          }

          .nav-item {
            white-space: nowrap;
            padding: 10px 12px;
          }

          .sidebar-footer {
            display: none;
          }

          .app-header {
            padding: 14px 18px;
          }

          .app-content {
            padding: 16px;
          }
        }
      `}</style>

      <Routes>
        <Route element={<MainLayout />}>
          <Route index element={<Dashboard />} />

          <Route path="resources" element={<Resources />} />
          <Route
            path="resources/:id"
            element={<ResourceDetails />}
          />

          <Route path="book/:id" element={<BookResource />} />

          <Route path="bookings" element={<MyBookings />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="notifications" element={<Notifications />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
