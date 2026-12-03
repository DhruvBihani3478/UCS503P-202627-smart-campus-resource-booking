
import {
  CheckCircle2,
  Clock3,
  XCircle,
  Bell,
  CalendarDays,
  ArrowRight,
  CheckCheck,
  Inbox,
} from "lucide-react"

import { useState } from "react"
import { useNavigate } from "react-router-dom"

const initialNotifications = [
  {
    id: 1,
    type: "approved",
    title: "Booking approved",
    message: "Your booking for Seminar Hall has been approved.",
    time: "10 minutes ago",
    date: "September 18, 2026",
    read: false,
  },
  {
    id: 2,
    type: "pending",
    title: "Booking request submitted",
    message:
      "Your request for Computer Lab 101 is waiting for approval.",
    time: "2 hours ago",
    date: "September 15, 2026",
    read: false,
  },
  {
    id: 3,
    type: "cancelled",
    title: "Booking cancelled",
    message:
      "Your Conference Room booking has been cancelled.",
    time: "Yesterday",
    date: "August 28, 2026",
    read: true,
  },
  {
    id: 4,
    type: "approved",
    title: "Booking approved",
    message:
      "Your booking request for AI & ML Lab has been approved.",
    time: "2 days ago",
    date: "September 22, 2026",
    read: true,
  },
]

function Notifications() {
  const navigate = useNavigate()

  const [notifications, setNotifications] = useState(
    initialNotifications
  )

  const totalCount = notifications.length

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length

  const approvedCount = notifications.filter(
    (notification) => notification.type === "approved"
  ).length

  const markAllAsRead = () => {
    setNotifications((current) =>
      current.map((notification) => ({
        ...notification,
        read: true,
      }))
    )
  }

  const getIcon = (type) => {
    if (type === "approved") {
      return (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
          <CheckCircle2 size={23} />
        </div>
      )
    }

    if (type === "pending") {
      return (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
          <Clock3 size={23} />
        </div>
      )
    }

    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-100 text-rose-700">
        <XCircle size={23} />
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">
            Notifications
          </h1>

          <p className="mt-2 text-slate-500">
            Stay updated with your bookings and resource requests.
          </p>
        </div>

        <button
          onClick={markAllAsRead}
          disabled={unreadCount === 0}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <CheckCheck size={17} />
          Mark all as read
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
              <Bell size={22} />
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Total notifications
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {totalCount}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
              <Clock3 size={22} />
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Unread
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {unreadCount}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
              <CheckCircle2 size={22} />
            </div>

            <div>
              <p className="text-sm text-slate-500">
                Approved
              </p>
              <p className="mt-1 text-2xl font-bold text-slate-900">
                {approvedCount}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Notification list */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5 sm:px-7">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Recent activity
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your latest booking updates.
            </p>
          </div>

          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
            {unreadCount} unread
          </span>
        </div>

        {notifications.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              <Inbox size={30} />
            </div>

            <h3 className="mt-5 font-bold text-slate-900">
              You're all caught up
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              New booking updates will appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                className={`p-5 transition sm:px-7 ${
                  notification.read
                    ? "bg-white"
                    : "bg-blue-50/50"
                }`}
              >
                <div className="flex items-start gap-4">
                  {getIcon(notification.type)}

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-bold text-slate-900">
                            {notification.title}
                          </h3>

                          {!notification.read && (
                            <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                              New
                            </span>
                          )}
                        </div>

                        <p className="mt-2 text-sm leading-6 text-slate-600">
                          {notification.message}
                        </p>
                      </div>

                      <span className="shrink-0 text-xs text-slate-400">
                        {notification.time}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <CalendarDays size={15} />
                        {notification.date}
                      </div>

                      <button
                        onClick={() => navigate("/bookings")}
                        className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-blue-700 transition hover:text-blue-900"
                      >
                        View bookings
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer note */}
      <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700">
          <Bell size={20} />
        </div>

        <div>
          <h3 className="font-bold text-slate-900">
            Stay informed
          </h3>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Booking approvals, pending requests, and cancellations
            will be shown in your notification feed.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Notifications
