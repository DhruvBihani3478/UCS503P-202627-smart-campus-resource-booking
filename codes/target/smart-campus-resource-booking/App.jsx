
import {
  LayoutDashboard,
  CalendarDays,
  Building2,
  ClipboardList,
  Bell,
  UserCircle,
  Settings,
  LogOut,
  GraduationCap
} from "lucide-react"

import {
  HashRouter,
  Routes,
  Route,
  NavLink,
  Navigate,
  Outlet,
  useNavigate
} from "react-router-dom"

import {
  AuthProvider,
  useAuth
} from "./src/context/AuthContext"

import {
  SignIn,
  Register
} from "./pages/AuthPages"

import Dashboard from "./pages/Dashboard"
import Resources from "./pages/Resources"
import MyBookings from "./pages/MyBookings"
import Calendar from "./pages/Calendar"
import Notifications from "./pages/Notifications"
import SettingsPage from "./pages/Settings"
import Profile from "./pages/Profile"
import ResourceDetails from "./pages/ResourceDetails"
import BookResource from "./pages/BookResource"


// ===============================
// Protected Route
// ===============================

function ProtectedRoute() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

          <p className="text-slate-500">
            Checking your session...
          </p>
        </div>
      </div>
    )
  }

  return user ? <Outlet /> : <Navigate to="/login" replace />
}


// ===============================
// Public Route
// ===============================

function PublicRoute() {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-500">
          Loading...
        </p>
      </div>
    )
  }

  return user ? <Navigate to="/" replace /> : <Outlet />
}


// ===============================
// Main Layout
// ===============================

function Layout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const navItems = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard
    },
    {
      name: "Resources",
      path: "/resources",
      icon: Building2
    },
    {
      name: "My Bookings",
      path: "/bookings",
      icon: ClipboardList
    },
    {
      name: "Calendar",
      path: "/calendar",
      icon: CalendarDays
    },
    {
      name: "Notifications",
      path: "/notifications",
      icon: Bell
    }
  ]

  const displayName = user?.name || user?.email || "Student"

  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("")

  async function handleLogout() {
    try {
      await logout()
    } finally {
      navigate("/login", { replace: true })
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* Sidebar */}

      <aside className="w-64 bg-slate-950 text-white flex flex-col shrink-0">

        {/* Logo */}

        <div className="h-20 flex items-center px-6 border-b border-slate-800">

          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <GraduationCap size={24} />
          </div>

          <div className="ml-3">
            <h1 className="font-bold text-lg">
              Resource Hub
            </h1>

            <p className="text-xs text-slate-400">
              Campus Booking
            </p>
          </div>

        </div>


        {/* Navigation */}

        <nav className="flex-1 px-4 py-6 space-y-2">

          {navItems.map((item) => {
            const Icon = item.icon

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                    isActive
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-950/30"
                      : "text-slate-300 hover:bg-slate-800 hover:text-white"
                  }`
                }
              >
                <Icon size={20} />

                <span>{item.name}</span>
              </NavLink>
            )
          })}

        </nav>


        {/* Bottom Navigation */}

        <div className="px-4 pb-6 space-y-2">

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <Settings size={20} />
            Settings
          </NavLink>

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`
            }
          >
            <UserCircle size={20} />
            Profile
          </NavLink>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:bg-red-500/10 hover:text-red-400 transition"
          >
            <LogOut size={20} />
            Sign out
          </button>

        </div>

      </aside>


      {/* Main Content */}

      <main className="flex-1 min-w-0">

        {/* Top Bar */}

        <header className="min-h-20 bg-white border-b border-slate-200 flex items-center justify-between px-5 lg:px-8 py-4">

          <div>
            <h2 className="text-xl font-semibold text-slate-900">
              Resource Hub
            </h2>

            <p className="text-sm text-slate-500">
              Campus Resource Booking System
            </p>
          </div>


          {/* Logged-in User */}

          <div className="flex items-center gap-3">

            <div className="hidden sm:flex items-center gap-3 pl-4 border-l border-slate-200">

              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-semibold">
                {initials || "S"}
              </div>

              <div className="max-w-48">
                <p className="text-sm font-semibold text-slate-900 truncate">
                  {displayName}
                </p>

                <p className="text-xs text-slate-500 truncate">
                  {user?.email || "Student"}
                </p>
              </div>

            </div>

          </div>

        </header>


        {/* Page Content */}

        <section className="p-4 sm:p-6 lg:p-8">

          <Outlet />

        </section>

      </main>

    </div>
  )
}


// ===============================
// App Routes
// ===============================

function App() {
  return (
    <HashRouter>
      <AuthProvider>

        <Routes>

          {/* Login and Registration */}

          <Route
            path="/login"
            element={<SignIn />}
          />

          <Route
            path="/register"
            element={<Register />}
          />


          {/* Protected Campus Pages */}

          <Route element={<ProtectedRoute />}>

            <Route element={<Layout />}>

              <Route
                index
                element={<Dashboard />}
              />

              <Route
                path="resources"
                element={<Resources />}
              />

              <Route
                path="resources/:id"
                element={<ResourceDetails />}
              />

              <Route
                path="/book/:id"
                element={<BookResource />}
              />

              <Route
                path="bookings"
                element={<MyBookings />}
              />

              <Route
                path="calendar"
                element={<Calendar />}
              />

              <Route
                path="notifications"
                element={<Notifications />}
              />

              <Route
                path="settings"
                element={<SettingsPage />}
              />

              <Route
                path="profile"
                element={<Profile />}
              />

            </Route>

          </Route>


          {/* Unknown Page */}

          <Route
            path="*"
            element={<Navigate to="/" replace />}
          />

        </Routes>

      </AuthProvider>
    </HashRouter>
  )
}

export default App
