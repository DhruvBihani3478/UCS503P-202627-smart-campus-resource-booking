
import { useState } from "react"
import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Clock,
  MapPin,
  CalendarCheck,
  CalendarClock,
  CheckCircle2
} from "lucide-react"

const sampleEvents = {
  "2026-09-11": [
    {
      resource: "Computer Lab 101",
      time: "10:00 AM - 11:00 AM",
      status: "booked"
    }
  ],
  "2026-09-15": [
    {
      resource: "Computer Lab 101",
      time: "10:00 AM - 11:00 AM",
      status: "mine"
    }
  ],
  "2026-09-18": [
    {
      resource: "Seminar Hall",
      time: "02:00 PM - 04:00 PM",
      status: "mine"
    }
  ],
  "2026-09-22": [
    {
      resource: "AI & ML Lab",
      time: "11:00 AM - 01:00 PM",
      status: "booked"
    }
  ],
  "2026-09-25": [
    {
      resource: "Conference Room",
      time: "09:00 AM - 10:00 AM",
      status: "booked"
    }
  ]
}

const upcomingBookings = [
  {
    resource: "Computer Lab 101",
    title: "DBMS Project Presentation",
    date: "2026-09-15",
    time: "10:00 AM - 11:00 AM",
    location: "Block A",
    status: "Your Booking"
  },
  {
    resource: "Seminar Hall",
    title: "Technical Workshop",
    date: "2026-09-18",
    time: "02:00 PM - 04:00 PM",
    location: "Block B",
    status: "Approved"
  }
]

const formatDateKey = (date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")

  return `${year}-${month}-${day}`
}

const formatMonth = (date) =>
  date.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric"
  })

const formatBookingDate = (dateString) =>
  new Date(`${dateString}T12:00:00`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric"
  })

function Calendar() {
  const [displayMonth, setDisplayMonth] = useState(
    new Date(2026, 8, 1)
  )

  const [selectedDate, setSelectedDate] = useState(
    "2026-09-11"
  )

  const year = displayMonth.getFullYear()
  const month = displayMonth.getMonth()

  const firstDay = new Date(year, month, 1)
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  // Convert Sunday-first JS weekday to Monday-first calendar
  const startingDay = (firstDay.getDay() + 6) % 7

  const calendarDays = []

  for (let i = 0; i < startingDay; i++) {
    calendarDays.push(
      new Date(year, month, 1 - startingDay + i)
    )
  }

  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(new Date(year, month, day))
  }

  while (calendarDays.length % 7 !== 0) {
    const lastDay = calendarDays[calendarDays.length - 1]
    calendarDays.push(
      new Date(
        lastDay.getFullYear(),
        lastDay.getMonth(),
        lastDay.getDate() + 1
      )
    )
  }

  const selectedEvents = sampleEvents[selectedDate] || []

  const myBookingCount = Object.values(sampleEvents)
    .flat()
    .filter((event) => event.status === "mine").length

  const totalEventCount = Object.values(sampleEvents)
    .flat().length

  const changeMonth = (amount) => {
    setDisplayMonth(new Date(year, month + amount, 1))
  }

  const goToToday = () => {
    const today = new Date()

    setDisplayMonth(
      new Date(today.getFullYear(), today.getMonth(), 1)
    )

    setSelectedDate(formatDateKey(today))
  }

  return (
    <div className="space-y-8">

      {/* Page Header */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-blue-600">
            <CalendarDays size={17} />
            Campus Schedule
          </div>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Calendar
          </h1>

          <p className="mt-2 text-slate-500">
            View resource bookings and availability.
          </p>
        </div>

        <button
          onClick={goToToday}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-blue-700"
        >
          <CalendarDays size={18} />
          Today
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                My Bookings
              </p>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                {myBookingCount}
              </p>
            </div>

            <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
              <CalendarCheck size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Sample Events
              </p>
              <p className="mt-2 text-2xl font-bold text-slate-900">
                {totalEventCount}
              </p>
            </div>

            <div className="rounded-xl bg-red-50 p-3 text-red-500">
              <CalendarClock size={22} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Selected Date
              </p>
              <p className="mt-2 text-lg font-bold text-slate-900">
                {new Date(`${selectedDate}T12:00:00`).toLocaleDateString(
                  "en-US",
                  { month: "short", day: "numeric", year: "numeric" }
                )}
              </p>
            </div>

            <div className="rounded-xl bg-green-50 p-3 text-green-600">
              <CheckCircle2 size={22} />
            </div>
          </div>
        </div>
      </div>

      {/* Calendar */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Calendar Toolbar */}
        <div className="flex flex-col gap-4 border-b border-slate-200 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => changeMonth(-1)}
              aria-label="Previous month"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-100"
            >
              <ChevronLeft size={20} />
            </button>

            <h2 className="min-w-40 text-xl font-bold text-slate-900">
              {formatMonth(displayMonth)}
            </h2>

            <button
              onClick={() => changeMonth(1)}
              aria-label="Next month"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-100"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-blue-600" />
              My Booking
            </div>

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500" />
              Booked
            </div>
          </div>
        </div>

        {/* Weekdays */}
        <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50">
          {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
            (day) => (
              <div
                key={day}
                className="py-3 text-center text-xs font-bold uppercase tracking-wide text-slate-500 sm:text-sm"
              >
                {day}
              </div>
            )
          )}
        </div>

        {/* Calendar Grid */}
        <div className="grid grid-cols-7">
          {calendarDays.map((date, index) => {
            const dateKey = formatDateKey(date)
            const isCurrentMonth = date.getMonth() === month
            const isSelected = dateKey === selectedDate
            const dayEvents = sampleEvents[dateKey] || []

            return (
              <button
                key={dateKey}
                onClick={() => setSelectedDate(dateKey)}
                className={`min-h-20 border-b border-r border-slate-100 p-1.5 text-left transition sm:min-h-32 sm:p-3 ${
                  isCurrentMonth
                    ? "bg-white hover:bg-blue-50/50"
                    : "bg-slate-50 text-slate-300"
                } ${
                  isSelected
                    ? "ring-2 ring-inset ring-blue-500"
                    : ""
                }`}
              >
                <div
                  className={`mx-auto flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold sm:mx-0 sm:h-8 sm:w-8 sm:text-sm ${
                    isSelected
                      ? "bg-blue-600 text-white"
                      : isCurrentMonth
                        ? "text-slate-700"
                        : "text-slate-300"
                  }`}
                >
                  {date.getDate()}
                </div>

                <div className="mt-1 space-y-1">
                  {dayEvents.map((event, eventIndex) => (
                    <div
                      key={`${dateKey}-${eventIndex}`}
                      className={`rounded-md px-1 py-1 text-left text-[10px] sm:px-2 sm:text-xs ${
                        event.status === "mine"
                          ? "border border-blue-100 bg-blue-50 text-blue-700"
                          : "border border-red-100 bg-red-50 text-red-700"
                      }`}
                    >
                      <p className="truncate font-semibold">
                        {event.resource}
                      </p>

                      <p className="hidden truncate opacity-80 sm:block">
                        {event.time}
                      </p>
                    </div>
                  ))}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Selected Date Details */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              Selected Date
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {new Date(`${selectedDate}T12:00:00`).toLocaleDateString(
                "en-US",
                {
                  weekday: "long",
                  month: "long",
                  day: "numeric",
                  year: "numeric"
                }
              )}
            </p>
          </div>

          <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-sm font-medium text-slate-600">
            {selectedEvents.length} event
            {selectedEvents.length !== 1 ? "s" : ""}
          </span>
        </div>

        {selectedEvents.length > 0 ? (
          <div className="space-y-3">
            {selectedEvents.map((event, index) => (
              <div
                key={index}
                className={`rounded-xl border p-4 ${
                  event.status === "mine"
                    ? "border-blue-100 bg-blue-50/50"
                    : "border-red-100 bg-red-50/50"
                }`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-bold text-slate-900">
                      {event.resource}
                    </h3>

                    <p className="mt-1 flex items-center gap-2 text-sm text-slate-500">
                      <Clock size={15} />
                      {event.time}
                    </p>
                  </div>

                  <span
                    className={`w-fit rounded-full px-3 py-1 text-xs font-semibold ${
                      event.status === "mine"
                        ? "bg-blue-100 text-blue-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {event.status === "mine" ? "My Booking" : "Booked"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-200 py-8 text-center">
            <CalendarDays
              size={30}
              className="mx-auto text-slate-300"
            />

            <p className="mt-3 font-semibold text-slate-700">
              No bookings on this date
            </p>

            <p className="mt-1 text-sm text-slate-500">
              Select another date to view its schedule.
            </p>
          </div>
        )}
      </div>

      {/* Upcoming Bookings */}
      <div>
        <div className="mb-5">
          <h2 className="text-xl font-bold text-slate-900">
            Upcoming Bookings
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Your upcoming resource reservations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {upcomingBookings.map((booking, index) => (
            <div
              key={index}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="font-bold text-slate-900">
                    {booking.resource}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    {booking.title}
                  </p>
                </div>

                <span className="w-fit rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                  {booking.status}
                </span>
              </div>

              <div className="mt-5 flex flex-col gap-3 border-t border-slate-100 pt-4 text-sm text-slate-500 sm:flex-row sm:flex-wrap sm:gap-5">
                <div className="flex items-center gap-2">
                  <CalendarDays size={16} className="text-blue-600" />
                  {formatBookingDate(booking.date)}
                </div>

                <div className="flex items-center gap-2">
                  <Clock size={16} className="text-blue-600" />
                  {booking.time}
                </div>

                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-blue-600" />
                  {booking.location}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Calendar
