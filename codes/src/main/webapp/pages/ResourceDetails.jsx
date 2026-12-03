
import {
  ArrowLeft,
  MapPin,
  Users,
  Monitor,
  Snowflake,
  CheckCircle2,
  CalendarDays,
  Clock,
  Wifi,
  Projector,
  PanelsTopLeft,
  Zap,
  SearchCheck,
  ChevronRight,
} from "lucide-react"

import { useNavigate } from "react-router-dom"

const resource = {
  id: 101,
  name: "Computer Lab 101",
  description:
    "A fully equipped computer laboratory suitable for classes, workshops and technical events.",
  status: "Available",
  capacity: "60 Students",
  computers: "60 PCs",
  airConditioning: "Available",
  location: "Block A, 2nd Floor",
  facilities: [
    { label: "High-speed Internet", icon: Wifi },
    { label: "Air Conditioning", icon: Snowflake },
    { label: "Projector", icon: Projector },
    { label: "60 Desktop PCs", icon: Monitor },
    { label: "Whiteboard", icon: PanelsTopLeft },
    { label: "Power Backup", icon: Zap },
  ],
}

const timeSlots = [
  { time: "09:00 – 10:00", status: "Available" },
  { time: "10:00 – 11:00", status: "Booked" },
  { time: "11:00 – 12:00", status: "Available" },
  { time: "12:00 – 13:00", status: "Available" },
]

const details = [
  { label: "Capacity", value: resource.capacity, icon: Users },
  { label: "Computers", value: resource.computers, icon: Monitor },
  {
    label: "Air conditioning",
    value: resource.airConditioning,
    icon: Snowflake,
  },
  { label: "Location", value: resource.location, icon: MapPin },
]

function ResourceDetails() {
  const navigate = useNavigate()

  return (
    <div className="mx-auto w-full max-w-7xl pb-10">
      {/* Back button */}
      <button
        onClick={() => navigate("/resources")}
        className="mb-6 inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <ArrowLeft size={18} />
        Back to Resources
      </button>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        {/* Hero section */}
        <div className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 px-6 py-8 text-white sm:px-10 sm:py-10">
          <div className="absolute -right-16 -top-24 h-64 w-64 rounded-full bg-white/10" />
          <div className="absolute -bottom-28 right-28 h-56 w-56 rounded-full bg-white/10" />

          <div className="relative flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 shadow-inner">
                <Monitor size={32} />
              </div>

              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-200/30 bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-100">
                  <CheckCircle2 size={15} />
                  {resource.status}
                </div>

                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                  {resource.name}
                </h1>

                <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">
                  {resource.description}
                </p>

                <p className="mt-4 inline-flex items-center gap-2 text-sm text-blue-100">
                  <MapPin size={16} />
                  {resource.location}
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate(`/book/${resource.id}`)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-blue-700 shadow-sm transition hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-700"
            >
              Book This Resource
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="space-y-10 p-5 sm:p-8 lg:p-10">
          {/* Resource overview */}
          <section>
            <div className="mb-4">
              <h2 className="text-lg font-bold text-slate-900">
                Resource Overview
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Key information about this campus facility.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {details.map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-slate-100 bg-slate-50/80 p-5 transition hover:border-blue-100 hover:bg-blue-50/40"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <Icon size={20} />
                  </div>

                  <p className="mt-4 text-sm text-slate-500">{label}</p>
                  <p className="mt-1 font-bold text-slate-900">{value}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Availability */}
          <section>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Availability
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Review the sample time slots before making a booking.
                </p>
              </div>

              <div className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600">
                <CalendarDays size={17} className="text-blue-600" />
                September 2026
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {timeSlots.map(({ time, status }) => {
                const available = status === "Available"

                return (
                  <div
                    key={time}
                    className={`rounded-2xl border p-4 ${
                      available
                        ? "border-emerald-200 bg-emerald-50/70"
                        : "border-rose-200 bg-rose-50/70"
                    }`}
                  >
                    <div
                      className={`flex items-center gap-2 text-sm font-bold ${
                        available ? "text-emerald-800" : "text-rose-800"
                      }`}
                    >
                      <Clock size={17} />
                      {time}
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          available ? "bg-emerald-500" : "bg-rose-500"
                        }`}
                      />

                      <p
                        className={`text-xs font-semibold ${
                          available ? "text-emerald-700" : "text-rose-700"
                        }`}
                      >
                        {status}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            <p className="mt-3 text-xs text-slate-400">
              Availability shown here is illustrative. Confirm the selected
              date and slot in the booking flow.
            </p>
          </section>

          {/* Facilities */}
          <section>
            <h2 className="text-lg font-bold text-slate-900">
              Facilities
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Equipment and amenities included with this resource.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {resource.facilities.map(({ label, icon: Icon }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                    <Icon size={18} />
                  </span>

                  <span className="text-sm font-medium text-slate-700">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom booking callout */}
          <div className="flex flex-col gap-4 rounded-2xl border border-blue-100 bg-blue-50/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700">
                <SearchCheck size={21} />
              </div>

              <div>
                <h3 className="font-bold text-slate-900">
                  Ready to reserve this space?
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Choose your date and time on the booking page.
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate(`/book/${resource.id}`)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Continue to Booking
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResourceDetails
