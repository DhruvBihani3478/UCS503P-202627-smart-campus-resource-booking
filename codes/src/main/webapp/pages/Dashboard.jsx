import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  Building2,
  CalendarDays,
  Clock,
  ArrowRight,
  Plus,
  CheckCircle2,
  Monitor,
  Presentation,
  Search,
  LayoutDashboard,
  ChevronRight,
  Sparkles,
  ClipboardList,
  RefreshCw
} from "lucide-react"

import api from "../src/services/api"

/* =========================
   API RESPONSE HELPERS
========================= */

const getArray = (response, key) => {
  const data = response?.data ?? response

  if (Array.isArray(data)) return data
  if (Array.isArray(data?.[key])) return data[key]
  if (Array.isArray(data?.data)) return data.data

  return []
}

const getResourceId = (resource) =>
  resource?.resourceId ??
  resource?.resource_id ??
  resource?.id

const getResourceName = (resource) =>
  resource?.resourceName ??
  resource?.resource_name ??
  resource?.name ??
  `Resource ${getResourceId(resource) ?? ""}`

const getResourceType = (resource) =>
  resource?.resourceType ??
  resource?.resource_type ??
  resource?.type ??
  "Resource"

const getSlotId = (slot) =>
  slot?.slotId ??
  slot?.slot_id ??
  slot?.id

const getSlotResourceId = (slot) =>
  slot?.resourceId ??
  slot?.resource_id

const getBookingId = (booking) =>
  booking?.bookingId ??
  booking?.booking_id ??
  booking?.id

const getBookingSlotId = (booking) =>
  booking?.slotId ??
  booking?.slot_id

const getBookingStatus = (booking) =>
  booking?.bookingStatus ??
  booking?.booking_status ??
  booking?.status ??
  "Unknown"

/* =========================
   DATE HELPERS
========================= */

const formatDate = (value) => {
  if (!value) return "Date unavailable"

  // Avoid timezone shifting for SQL date strings such as 2026-11-28
  const dateString = String(value).split("T")[0]

  const parts = dateString.split("-")

  if (parts.length === 3) {
    const [year, month, day] = parts.map(Number)

    if (year && month && day) {
      const date = new Date(year, month - 1, day)

      return date.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }
  }

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) {
    return String(value)
  }

  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  })
}

const getDateValue = (value) => {
  if (!value) return 0

  const dateString = String(value).split("T")[0]
  const parts = dateString.split("-")

  if (parts.length === 3) {
    const [year, month, day] = parts.map(Number)

    if (year && month && day) {
      return new Date(year, month - 1, day).getTime()
    }
  }

  const date = new Date(value)

  return Number.isNaN(date.getTime()) ? 0 : date.getTime()
}

const getTodayLabel = () =>
  new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric"
  })

/* =========================
   STATUS HELPERS
========================= */

const normalizeStatus = (status) =>
  String(status ?? "Unknown").trim().toLowerCase()

const statusStyles = {
  approved: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  confirmed: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  pending: "bg-amber-50 text-amber-700 ring-amber-600/20",
  rejected: "bg-red-50 text-red-700 ring-red-600/20",
  cancelled: "bg-red-50 text-red-700 ring-red-600/20",
  canceled: "bg-red-50 text-red-700 ring-red-600/20"
}

const getStatusStyle = (status) =>
  statusStyles[normalizeStatus(status)] ??
  "bg-slate-100 text-slate-700 ring-slate-200"

const isPending = (status) =>
  normalizeStatus(status).includes("pending")

const isApproved = (status) => {
  const normalized = normalizeStatus(status)

  return (
    normalized.includes("approved") ||
    normalized.includes("confirmed")
  )
}

const isRejectedOrCancelled = (status) => {
  const normalized = normalizeStatus(status)

  return (
    normalized.includes("rejected") ||
    normalized.includes("cancelled") ||
    normalized.includes("canceled")
  )
}

/* =========================
   RESOURCE VISUAL HELPERS
========================= */

const getResourceIcon = (type) => {
  const normalized = String(type).toLowerCase()

  if (normalized.includes("lab")) return Monitor

  if (
    normalized.includes("hall") ||
    normalized.includes("seminar") ||
    normalized.includes("presentation")
  ) {
    return Presentation
  }

  if (
    normalized.includes("equipment") ||
    normalized.includes("projector")
  ) {
    return Monitor
  }

  return Building2
}

const getResourceColor = (type) => {
  const normalized = String(type).toLowerCase()

  if (normalized.includes("lab")) {
    return {
      icon: "bg-blue-100 text-blue-700",
      gradient: "from-blue-50 via-white to-indigo-50"
    }
  }

  if (normalized.includes("hall")) {
    return {
      icon: "bg-violet-100 text-violet-700",
      gradient: "from-violet-50 via-white to-purple-50"
    }
  }

  if (normalized.includes("equipment")) {
    return {
      icon: "bg-emerald-100 text-emerald-700",
      gradient: "from-emerald-50 via-white to-teal-50"
    }
  }

  return {
    icon: "bg-slate-100 text-slate-700",
    gradient: "from-slate-50 via-white to-gray-50"
  }
}

/* =========================
   DASHBOARD
========================= */

function Dashboard() {
  const navigate = useNavigate()

  const [resources, setResources] = useState([])
  const [bookings, setBookings] = useState([])
  const [slots, setSlots] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const today = getTodayLabel()

  /* =========================
     LOAD DATA
  ========================= */

  const loadDashboard = async () => {
    setLoading(true)
    setError("")

    try {
      const [
        resourceResponse,
        bookingResponse,
        slotResponse
      ] = await Promise.all([
        api.get("/resources"),
        api.get("/bookings"),
        api.get("/slots")
      ])

      setResources(getArray(resourceResponse, "resources"))
      setBookings(getArray(bookingResponse, "bookings"))
      setSlots(getArray(slotResponse, "slots"))
    } catch (err) {
      console.error("Dashboard loading error:", err)

      setError(
        err.response?.status === 401
          ? "Your session has expired. Please log in again."
          : "Unable to load dashboard information. Please try again."
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadDashboard()
  }, [])

  /* =========================
     DATA LOOKUPS
  ========================= */

  const getSlotForBooking = (booking) => {
    const bookingSlotId = getBookingSlotId(booking)

    return slots.find(
      (slot) =>
        String(getSlotId(slot)) === String(bookingSlotId)
    )
  }

  const getResourceForBooking = (booking) => {
    const slot = getSlotForBooking(booking)

    if (!slot) return null

    const resourceId = getSlotResourceId(slot)

    return resources.find(
      (resource) =>
        String(getResourceId(resource)) === String(resourceId)
    )
  }

  const getBookingResourceName = (booking) => {
    const resource = getResourceForBooking(booking)

    if (resource) {
      return getResourceName(resource)
    }

    const slot = getSlotForBooking(booking)

    if (slot) {
      return `Resource ${getSlotResourceId(slot)}`
    }

    return `Slot ${getBookingSlotId(booking) ?? "Unknown"}`
  }

  const getBookingDate = (booking) => {
    const slot = getSlotForBooking(booking)

    return (
      booking.bookingDate ??
      booking.booking_date ??
      booking.date ??
      slot?.date ??
      slot?.slotDate ??
      "Date unavailable"
    )
  }

  const getBookingTime = (booking) => {
    const slot = getSlotForBooking(booking)

    if (!slot) {
      return "Time unavailable"
    }

    const start =
      slot.startTime ??
      slot.start_times ??
      slot.start_time

    const end =
      slot.endTime ??
      slot.end_times ??
      slot.end_time

    if (start && end) {
      return `${start} – ${end}`
    }

    if (start) return start

    return "Time unavailable"
  }

  /* =========================
     STATISTICS
  ========================= */

  const pendingBookings = bookings.filter((booking) =>
    isPending(getBookingStatus(booking))
  )

  const approvedBookings = bookings.filter((booking) =>
    isApproved(getBookingStatus(booking))
  )

  const rejectedBookings = bookings.filter((booking) =>
    isRejectedOrCancelled(getBookingStatus(booking))
  )

  const stats = [
    {
      title: "Total Resources",
      value: resources.length,
      description: "Registered campus resources",
      icon: Building2,
      iconStyle: "bg-blue-50 text-blue-600",
      accent: "border-l-blue-500"
    },
    {
      title: "My Bookings",
      value: bookings.length,
      description: "Your booking requests",
      icon: CalendarDays,
      iconStyle: "bg-violet-50 text-violet-600",
      accent: "border-l-violet-500"
    },
    {
      title: "Pending Requests",
      value: pendingBookings.length,
      description: "Awaiting approval",
      icon: Clock,
      iconStyle: "bg-amber-50 text-amber-600",
      accent: "border-l-amber-500"
    },
    {
      title: "Approved Bookings",
      value: approvedBookings.length,
      description: "Approved reservations",
      icon: CheckCircle2,
      iconStyle: "bg-emerald-50 text-emerald-600",
      accent: "border-l-emerald-500"
    }
  ]

  /* =========================
     RECENT BOOKINGS
  ========================= */

  const recentBookings = useMemo(() => {
    return [...bookings]
      .sort((a, b) => {
        return (
          getDateValue(getBookingDate(b)) -
          getDateValue(getBookingDate(a))
        )
      })
      .slice(0, 5)
  }, [bookings, slots])

  /* =========================
     UI
  ========================= */

  return (
    <div className="mx-auto max-w-[1500px] space-y-7 pb-10">
      {/* Welcome banner */}
      <section className="relative isolate overflow-hidden rounded-[28px] bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 px-6 py-7 text-white shadow-[0_20px_60px_-25px_rgba(30,64,175,0.45)] sm:px-9 sm:py-9">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-64 w-64 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative flex flex-col gap-7 xl:flex-row xl:items-end xl:justify-between">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-blue-100 backdrop-blur">
              <Sparkles size={14} />
              SMART CAMPUS • RESOURCE HUB
            </div>

            <p className="mb-2 text-sm font-medium text-blue-200">
              {today}
            </p>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Your campus, organized.
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
              Find the spaces and equipment you need, manage your bookings,
              and keep your schedule running smoothly.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => navigate("/resources")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-blue-50"
            >
              <Plus size={18} />
              Make a booking
            </button>

            <button
              onClick={() => navigate("/bookings")}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
            >
              <ClipboardList size={18} />
              My bookings
            </button>
          </div>
        </div>
      </section>

      {/* Error state */}
      {error && (
        <div className="flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-red-700">{error}</p>
          <button
            onClick={loadDashboard}
            className="inline-flex items-center gap-2 self-start rounded-lg border border-red-200 bg-white px-3.5 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100"
          >
            <RefreshCw size={15} />
            Try again
          </button>
        </div>
      )}

      {/* Summary cards */}
      <section>
        <div className="mb-4 flex items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900">
              At a glance
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              A quick overview of your campus activity.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 2xl:grid-cols-4">
          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <article
                key={stat.title}
                className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>
                    <p className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
                      {loading ? "—" : stat.value}
                    </p>
                  </div>
                  <div className={`rounded-2xl p-3 ${stat.iconStyle}`}>
                    <Icon size={22} strokeWidth={1.8} />
                  </div>
                </div>
                <p className="mt-4 text-xs text-slate-500">
                  {stat.description}
                </p>
              </article>
            )
          })}
        </div>
      </section>

      {/* Resources */}
      <section>
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight text-slate-900">
              Explore resources
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Spaces and equipment available across campus.
            </p>
          </div>
          <button
            onClick={() => navigate("/resources")}
            className="inline-flex items-center gap-2 self-start rounded-lg px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
          >
            Browse all <ArrowRight size={16} />
          </button>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="h-28 rounded-xl bg-slate-100" />
                <div className="mt-4 h-5 w-2/3 rounded bg-slate-100" />
                <div className="mt-2 h-4 w-1/2 rounded bg-slate-100" />
                <div className="mt-5 h-10 rounded-lg bg-slate-100" />
              </div>
            ))}
          </div>
        ) : resources.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <Building2 className="mx-auto text-slate-400" size={36} />
            <h3 className="mt-3 font-semibold text-slate-800">
              No resources available yet
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Registered campus facilities will appear here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 2xl:grid-cols-3">
            {resources.slice(0, 3).map((resource) => {
              const id = getResourceId(resource)
              const name = getResourceName(resource)
              const type = getResourceType(resource)
              const Icon = getResourceIcon(type)
              const color = getResourceColor(type)

              return (
                <article
                  key={id ?? name}
                  className="group overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"
                >
                  <div className={`relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br ${color.gradient}`}>
                    <div className="absolute -right-8 -top-12 h-36 w-36 rounded-full bg-white/55" />
                    <div className="absolute -bottom-16 -left-8 h-40 w-40 rounded-full bg-white/55" />
                    <span className="absolute left-4 top-4 rounded-full border border-white/80 bg-white/75 px-3 py-1 text-xs font-semibold text-slate-600 backdrop-blur">
                      {type}
                    </span>
                    <div className={`relative flex h-16 w-16 items-center justify-center rounded-2xl ${color.icon} shadow-sm transition group-hover:scale-105`}>
                      <Icon size={32} strokeWidth={1.7} />
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="text-lg font-bold text-slate-900 transition group-hover:text-blue-700">
                      {name}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-500">
                      Resource ID: {id ?? "Not available"}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-2">
                      <button
                        onClick={() => navigate(`/resources/${id}`)}
                        disabled={!id}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 disabled:opacity-50"
                      >
                        Details <ChevronRight size={16} />
                      </button>
                      <button
                        onClick={() => navigate(`/book/${id}`)}
                        disabled={!id}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
                      >
                        Book now <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>

      {/* Recent bookings */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm">
        <div className="flex flex-col gap-3 border-b border-slate-100 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <h2 className="text-lg font-bold tracking-tight text-slate-900">
              Recent bookings
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your latest reservation activity.
            </p>
          </div>
          <button
            onClick={() => navigate("/bookings")}
            className="inline-flex items-center gap-2 self-start rounded-lg px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-50"
          >
            View all bookings <ArrowRight size={16} />
          </button>
        </div>

        {loading ? (
          <div className="p-6 text-sm text-slate-500">Loading bookings…</div>
        ) : recentBookings.length === 0 ? (
          <div className="px-6 py-10 text-center">
            <CalendarDays className="mx-auto text-slate-400" size={32} />
            <p className="mt-3 font-semibold text-slate-800">No bookings yet</p>
            <p className="mt-1 text-sm text-slate-500">
              Your reservations will appear here after you make a booking.
            </p>
            <button
              onClick={() => navigate("/resources")}
              className="mt-4 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Find a resource
            </button>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/80 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th className="px-6 py-4">Resource</th>
                    <th className="px-6 py-4">Date & time</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-right">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {recentBookings.map((booking, index) => {
                    const status = getBookingStatus(booking)
                    const bookingId = getBookingId(booking)

                    return (
                      <tr key={bookingId ?? index} className="transition hover:bg-slate-50/70">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                              <Building2 size={18} />
                            </div>
                            <span className="text-sm font-semibold text-slate-800">
                              {getBookingResourceName(booking)}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-sm font-medium text-slate-800">
                            {formatDate(getBookingDate(booking))}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {getBookingTime(booking)}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${getStatusStyle(status)}`}>
                            {status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            onClick={() => navigate("/bookings")}
                            aria-label="View bookings"
                            className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-50 hover:text-blue-700"
                          >
                            <ArrowRight size={17} />
                          </button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>

            <div className="divide-y divide-slate-100 md:hidden">
              {recentBookings.map((booking, index) => {
                const status = getBookingStatus(booking)
                const bookingId = getBookingId(booking)

                return (
                  <div key={bookingId ?? index} className="space-y-3 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-semibold text-slate-900">
                          {getBookingResourceName(booking)}
                        </h3>
                        <p className="mt-1 text-xs text-slate-500">
                          {formatDate(getBookingDate(booking))}
                        </p>
                      </div>
                      <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${getStatusStyle(status)}`}>
                        {status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      <Clock size={14} />
                      {getBookingTime(booking)}
                    </div>
                    <button
                      onClick={() => navigate("/bookings")}
                      className="text-sm font-semibold text-blue-700 hover:text-blue-800"
                    >
                      View booking details →
                    </button>
                  </div>
                )
              })}
            </div>
          </>
        )}

        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/60 px-5 py-3 sm:px-6">
          <p className="text-xs text-slate-500">
            Showing {recentBookings.length} recent bookings
          </p>
          <button
            onClick={() => navigate("/bookings")}
            className="text-xs font-semibold text-slate-600 transition hover:text-blue-700"
          >
            Manage bookings
          </button>
        </div>
      </section>

      {/* Quick actions */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold tracking-tight text-slate-900">
            Quick actions
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Common tasks, right at your fingertips.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <button
            onClick={() => navigate("/resources")}
            className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
          >
            <div className="rounded-xl bg-blue-50 p-3 text-blue-700 transition group-hover:bg-blue-600 group-hover:text-white">
              <Search size={21} />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-slate-900">Find a resource</p>
              <p className="mt-1 text-xs text-slate-500">Explore campus facilities</p>
            </div>
            <ArrowRight size={17} className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-700" />
          </button>

          <button
            onClick={() => navigate("/bookings")}
            className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-violet-200 hover:shadow-md"
          >
            <div className="rounded-xl bg-violet-50 p-3 text-violet-700 transition group-hover:bg-violet-600 group-hover:text-white">
              <CalendarDays size={21} />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-slate-900">My bookings</p>
              <p className="mt-1 text-xs text-slate-500">Track your reservations</p>
            </div>
            <ArrowRight size={17} className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-violet-700" />
          </button>

          <button
            onClick={() => navigate("/calendar")}
            className="group flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
          >
            <div className="rounded-xl bg-emerald-50 p-3 text-emerald-700 transition group-hover:bg-emerald-600 group-hover:text-white">
              <LayoutDashboard size={21} />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-slate-900">Booking calendar</p>
              <p className="mt-1 text-xs text-slate-500">See your schedule</p>
            </div>
            <ArrowRight size={17} className="text-slate-400 transition group-hover:translate-x-1 group-hover:text-emerald-700" />
          </button>
        </div>
      </section>
    </div>
  )
}

export default Dashboard