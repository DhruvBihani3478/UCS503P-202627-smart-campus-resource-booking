
import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import {
  CalendarDays,
  Clock,
  MapPin,
  XCircle,
  CheckCircle2,
  Clock3,
  ClipboardList,
  RefreshCw,
  Building2,
  AlertCircle
} from "lucide-react"

import api from "../src/services/api"

const getArray = (response) => {
  const data = response?.data ?? response

  if (Array.isArray(data)) return data
  if (Array.isArray(data?.bookings)) return data.bookings
  if (Array.isArray(data?.data)) return data.data

  return []
}

const getStatus = (booking) =>
  booking.status ??
  booking.bookingStatus ??
  booking.booking_status ??
  "Unknown"

const normalizeStatus = (status) => {
  const value = String(status).toLowerCase().trim()

  if (value.includes("pending")) return "Pending"
  if (value.includes("approved") || value.includes("confirmed")) return "Approved"
  if (value.includes("reject")) return "Rejected"
  if (value.includes("cancel")) return "Cancelled"
  if (value.includes("complete")) return "Completed"

  return status || "Unknown"
}

const getId = (booking) =>
  booking.bookingId ??
  booking.booking_id ??
  booking.id

const getResourceName = (booking) => {
  const resource =
    booking.resourceName ??
    booking.resource_name ??
    booking.resource

  if (typeof resource === "string") return resource

  if (resource && typeof resource === "object") {
    return resource.resourceName ?? resource.name ?? "Resource"
  }

  return `Resource ${booking.resourceId ?? booking.resource_id ?? ""}`
}

const getResourceType = (booking) =>
  booking.resourceType ??
  booking.resource_type ??
  booking.type ??
  booking.resource?.type ??
  "Resource"

const getBookingDate = (booking) =>
  booking.bookingDate ??
  booking.booking_date ??
  booking.date

const getBookingTime = (booking) => {
  const start =
    booking.startTime ??
    booking.start_time ??
    booking.slotStartTime ??
    booking.slot?.startTime

  const end =
    booking.endTime ??
    booking.end_time ??
    booking.slotEndTime ??
    booking.slot?.endTime

  if (start && end) return `${start} – ${end}`
  if (start) return start

  return "Time not available"
}

const formatDate = (value) => {
  if (!value) return "Date not available"

  const date = new Date(value)

  if (Number.isNaN(date.getTime())) return String(value)

  return date.toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric"
  })
}

function MyBookings() {
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState("All")
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const tabs = [
    "All",
    "Pending",
    "Approved",
    "Completed",
    "Cancelled",
    "Rejected"
  ]

  const loadBookings = async () => {
    setLoading(true)
    setError("")

    try {
      const response = await api.get("/bookings")
      setBookings(getArray(response))
    } catch (err) {
      console.error("Bookings loading error:", err)

      setError(
        err.response?.status === 401
          ? "Your session has expired. Please log in again."
          : "Unable to load your bookings. Please try again."
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadBookings()
  }, [])

  const filteredBookings = useMemo(() => {
    if (activeTab === "All") return bookings

    return bookings.filter(
      (booking) => normalizeStatus(getStatus(booking)) === activeTab
    )
  }, [bookings, activeTab])

  const statusStyles = {
    Approved: "text-emerald-700 bg-emerald-50 border-emerald-200",
    Pending: "text-amber-700 bg-amber-50 border-amber-200",
    Cancelled: "text-red-700 bg-red-50 border-red-200",
    Rejected: "text-red-700 bg-red-50 border-red-200",
    Completed: "text-blue-700 bg-blue-50 border-blue-200",
    Unknown: "text-slate-600 bg-slate-100 border-slate-200"
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case "Approved":
        return <CheckCircle2 size={15} />
      case "Pending":
        return <Clock3 size={15} />
      case "Cancelled":
      case "Rejected":
        return <XCircle size={15} />
      case "Completed":
        return <CheckCircle2 size={15} />
      default:
        return <AlertCircle size={15} />
    }
  }

  const BookingCard = ({ booking }) => {
    const status = normalizeStatus(getStatus(booking))
    const bookingId = getId(booking)

    return (
      <article className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 hover:shadow-md sm:p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">

          {/* Booking information */}
          <div className="flex min-w-0 gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 sm:h-14 sm:w-14">
              <ClipboardList size={24} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-bold text-slate-900 sm:text-lg">
                  {getResourceName(booking)}
                </h2>

                <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${statusStyles[status] || statusStyles.Unknown}`}>
                  {getStatusIcon(status)}
                  {status}
                </span>
              </div>

              <p className="mt-1 text-sm text-slate-500">
                {getResourceType(booking)}
              </p>

              {/* Booking details */}
              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <CalendarDays size={16} className="shrink-0" />
                  {formatDate(getBookingDate(booking))}
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Clock size={16} className="shrink-0" />
                  {getBookingTime(booking)}
                </div>

                {(booking.location || booking.resourceLocation) && (
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <MapPin size={16} className="shrink-0" />
                    {booking.location ?? booking.resourceLocation}
                  </div>
                )}
              </div>

              {/* Optional details from API */}
              {(booking.purpose || booking.description) && (
                <div className="mt-4 rounded-xl bg-slate-50 p-3">
                  <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                    Purpose
                  </p>

                  <p className="mt-1 text-sm text-slate-700">
                    {booking.purpose ?? booking.description}
                  </p>
                </div>
              )}

              {booking.participants != null && (
                <p className="mt-3 text-sm text-slate-500">
                  <span className="font-medium text-slate-700">
                    Participants:
                  </span>{" "}
                  {booking.participants}
                </p>
              )}

              {bookingId != null && (
                <p className="mt-3 text-xs text-slate-400">
                  Booking ID: {bookingId}
                </p>
              )}
            </div>
          </div>

          {/* Actions */}
          <div className="flex shrink-0 flex-row gap-2 lg:flex-col">
            <button
              onClick={() => navigate("/resources")}
              className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Resources
            </button>
          </div>
        </div>
      </article>
    )
  }

  const bookingCounts = {
    All: bookings.length,
    Pending: bookings.filter((booking) => normalizeStatus(getStatus(booking)) === "Pending").length,
    Approved: bookings.filter((booking) => normalizeStatus(getStatus(booking)) === "Approved").length,
    Completed: bookings.filter((booking) => normalizeStatus(getStatus(booking)) === "Completed").length,
    Cancelled: bookings.filter((booking) => normalizeStatus(getStatus(booking)) === "Cancelled").length,
    Rejected: bookings.filter((booking) => normalizeStatus(getStatus(booking)) === "Rejected").length
  }

  return (
    <div className="mx-auto max-w-[1400px] space-y-7 pb-10">
      {/* Welcome header */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-indigo-900 px-6 py-8 text-white shadow-lg shadow-blue-950/10 sm:px-8 sm:py-10">
        <div className="pointer-events-none absolute -right-12 -top-20 h-64 w-64 rounded-full bg-blue-400/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-28 right-1/3 h-56 w-56 rounded-full bg-indigo-300/10 blur-2xl" />
        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold text-blue-100">
              <ClipboardList size={14} />
              Booking overview
            </div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">My bookings</h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100/80 sm:text-base">
              Keep track of your campus resource requests, booking dates, and approval status.
            </p>
          </div>
          <button
            type="button"
            onClick={loadBookings}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 self-start rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-60 sm:self-auto"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh bookings
          </button>
        </div>
      </section>

      {/* Summary cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { label: "Total bookings", value: bookingCounts.All, icon: ClipboardList, color: "bg-blue-50 text-blue-700" },
          { label: "Awaiting review", value: bookingCounts.Pending, icon: Clock3, color: "bg-amber-50 text-amber-700" },
          { label: "Approved", value: bookingCounts.Approved, icon: CheckCircle2, color: "bg-emerald-50 text-emerald-700" }
        ].map((stat) => {
          const Icon = stat.icon
          return (
            <div key={stat.label} className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
              <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${stat.color}`}>
                <Icon size={22} />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <p className="mt-1 text-2xl font-bold tabular-nums text-slate-900">{stat.value}</p>
              </div>
            </div>
          )
        })}
      </section>

      {error && (
        <div className="flex flex-col gap-3 rounded-2xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-red-700">{error}</p>
          <button
            type="button"
            onClick={loadBookings}
            className="rounded-lg border border-red-200 bg-white px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100"
          >
            Retry
          </button>
        </div>
      )}

      {/* Status filter */}
      <section className="rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm sm:p-4">
        <div className="mb-3 flex flex-col gap-1 px-1 sm:flex-row sm:items-center sm:justify-between">
          <h2 className="text-base font-bold text-slate-900">Booking history</h2>
          <p className="text-xs text-slate-500">Filter by request status</p>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {tabs.map((tab) => {
            const count = bookingCounts[tab] ?? 0
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                aria-pressed={activeTab === tab}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                  activeTab === tab
                    ? "bg-slate-950 text-white shadow-sm"
                    : "text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                }`}
              >
                {tab}
                <span className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${
                  activeTab === tab ? "bg-white/15 text-white" : "bg-slate-100 text-slate-500"
                }`}>
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </section>

      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          Showing <span className="font-semibold text-slate-700">{loading ? "—" : filteredBookings.length}</span>{" "}
          {filteredBookings.length === 1 ? "booking" : "bookings"}
          {activeTab !== "All" ? ` · ${activeTab}` : ""}
        </p>
      </div>

      {loading && (
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div key={item} className="animate-pulse rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex gap-4">
                <div className="h-14 w-14 rounded-xl bg-slate-100" />
                <div className="flex-1 space-y-3">
                  <div className="h-5 w-1/3 rounded bg-slate-100" />
                  <div className="h-4 w-1/4 rounded bg-slate-100" />
                  <div className="h-4 w-2/3 rounded bg-slate-100" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && filteredBookings.length > 0 && (
        <div className="space-y-4">
          {filteredBookings.map((booking, index) => (
            <BookingCard key={getId(booking) ?? index} booking={booking} />
          ))}
        </div>
      )}

      {!loading && filteredBookings.length === 0 && !error && (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <ClipboardList size={30} />
          </div>
          <h3 className="mt-5 text-lg font-bold text-slate-900">
            No {activeTab === "All" ? "" : activeTab.toLowerCase()} bookings found
          </h3>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            {activeTab === "All"
              ? "You haven't made any bookings yet. Explore campus resources to request a space or equipment."
              : `There are no ${activeTab.toLowerCase()} bookings to display right now.`}
          </p>
          <button
            type="button"
            onClick={() => navigate("/resources")}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Building2 size={17} />
            Explore resources
          </button>
        </div>
      )}

      <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-4 sm:p-5">
        <div className="rounded-xl bg-white p-2 text-blue-600 shadow-sm">
          <CalendarDays size={20} />
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-800">Keep your schedule up to date</p>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Refresh your bookings to check for the latest status changes. Approval status is shown as returned by the system.
          </p>
        </div>
      </div>
    </div>
  )
}

export default MyBookings
