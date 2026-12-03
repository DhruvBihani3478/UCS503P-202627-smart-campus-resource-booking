
import {
  Settings as SettingsIcon,
  Bell,
  Mail,
  CalendarDays,
  ShieldCheck,
  Eye,
  Moon,
  Globe,
  ChevronRight,
} from "lucide-react"

import { useState } from "react"

function Settings() {
  const [preferences, setPreferences] = useState({
    bookingUpdates: true,
    emailNotifications: true,
    reminders: true,
    profileVisibility: true,
    darkMode: false,
  })

  const togglePreference = (key) => {
    setPreferences((current) => ({
      ...current,
      [key]: !current[key],
    }))
  }

  const preferenceGroups = [
    {
      title: "Notifications",
      description: "Choose which updates you want to receive.",
      items: [
        {
          key: "bookingUpdates",
          label: "Booking updates",
          description:
            "Receive updates when your booking is approved, pending, or cancelled.",
          icon: Bell,
        },
        {
          key: "emailNotifications",
          label: "Email notifications",
          description:
            "Receive important campus booking notifications by email.",
          icon: Mail,
        },
        {
          key: "reminders",
          label: "Booking reminders",
          description:
            "Get reminders before your scheduled resource booking.",
          icon: CalendarDays,
        },
      ],
    },
    {
      title: "Privacy",
      description: "Manage how your account information is displayed.",
      items: [
        {
          key: "profileVisibility",
          label: "Profile visibility",
          description:
            "Allow your basic profile information to be visible within the campus system.",
          icon: Eye,
        },
      ],
    },
    {
      title: "Appearance",
      description: "Customize the way the application looks.",
      items: [
        {
          key: "darkMode",
          label: "Dark mode",
          description:
            "Use a darker appearance for the application interface.",
          icon: Moon,
        },
      ],
    },
  ]

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 pb-10">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          Settings
        </h1>
        <p className="mt-2 text-slate-500">
          Manage your application preferences and account options.
        </p>
      </div>

      {/* Settings hero */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-6 text-white shadow-sm sm:p-8">
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10" />
        <div className="absolute -bottom-28 right-32 h-56 w-56 rounded-full bg-white/10" />

        <div className="relative flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15">
            <SettingsIcon size={32} />
          </div>

          <div>
            <h2 className="text-2xl font-bold">
              Application Preferences
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100">
              Personalize your Smart Campus experience by adjusting
              notifications, privacy, and display preferences.
            </p>
          </div>
        </div>
      </div>

      {/* Settings groups */}
      <div className="space-y-6">
        {preferenceGroups.map((group) => (
          <section
            key={group.title}
            className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
              <h2 className="text-lg font-bold text-slate-900">
                {group.title}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {group.description}
              </p>
            </div>

            <div className="divide-y divide-slate-100">
              {group.items.map((item) => {
                const Icon = item.icon
                const enabled = preferences[item.key]

                return (
                  <div
                    key={item.key}
                    className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                        <Icon size={21} />
                      </div>

                      <div>
                        <h3 className="font-semibold text-slate-900">
                          {item.label}
                        </h3>
                        <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-500">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      aria-label={item.label}
                      onClick={() => togglePreference(item.key)}
                      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                        enabled ? "bg-blue-600" : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-sm transition-transform ${
                          enabled ? "translate-x-6" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </div>
                )
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Account section */}
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-5 py-5 sm:px-7">
          <h2 className="text-lg font-bold text-slate-900">
            Account & Security
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Review your account-related options.
          </p>
        </div>

        <div className="divide-y divide-slate-100">
          <div className="flex items-center gap-4 p-5 sm:px-7">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <ShieldCheck size={21} />
            </div>

            <div className="flex-1">
              <h3 className="font-semibold text-slate-900">
                Account security
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Keep your account information protected.
              </p>
            </div>

            <ChevronRight size={20} className="text-slate-400" />
          </div>

          <div className="flex items-center gap-4 p-5 sm:px-7">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
              <Globe size={21} />
            </div>

            <div className="flex-1">
              <h3 className="font-semibold text-slate-900">
                Language & region
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Application language and regional preferences.
              </p>
            </div>

            <span className="text-sm font-medium text-slate-500">
              English
            </span>
          </div>
        </div>
      </section>

      {/* Info note */}
      <div className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700">
            <SettingsIcon size={20} />
          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              Preferences
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              These switches currently update the page state only.
              Preferences are not saved to your account or applied
              across the application yet.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings
  