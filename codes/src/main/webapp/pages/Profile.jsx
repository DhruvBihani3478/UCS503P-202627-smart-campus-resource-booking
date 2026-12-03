
import {
  UserRound,
  Mail,
  GraduationCap,
  Building2,
  ShieldCheck,
  CalendarDays,
  ContactRound,
} from "lucide-react"

function Profile() {
  // Replace these placeholder values with your logged-in user's data
  const profile = {
    name: "Student Name",
    email: "student@example.com",
    role: "Student",
    department: "Computer Science",
    studentId: "Student ID",
    joined: "Campus Member",
  }

  const accountDetails = [
    {
      label: "Full Name",
      value: profile.name,
      icon: UserRound,
    },
    {
      label: "Email Address",
      value: profile.email,
      icon: Mail,
    },
    {
      label: "Student ID",
      value: profile.studentId,
      icon: ContactRound,
    },
    {
      label: "Department",
      value: profile.department,
      icon: GraduationCap,
    },
  ]

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 pb-10">
      {/* Page heading */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          My Profile
        </h1>
        <p className="mt-2 text-slate-500">
          View your personal information and account details.
        </p>
      </div>

      {/* Profile header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 p-6 text-white shadow-sm sm:p-8">
        <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10" />
        <div className="absolute -bottom-28 right-32 h-56 w-56 rounded-full bg-white/10" />

        <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15">
            <UserRound size={42} />
          </div>

          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold text-blue-100">
              <ShieldCheck size={14} />
              {profile.role}
            </span>

            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              {profile.name}
            </h2>

            <p className="mt-2 flex items-center gap-2 text-sm text-blue-100">
              <Mail size={16} />
              {profile.email}
            </p>
          </div>
        </div>
      </div>

      {/* Account summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
            <GraduationCap size={22} />
          </div>

          <p className="mt-4 text-sm text-slate-500">Department</p>
          <p className="mt-1 font-bold text-slate-900">
            {profile.department}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-indigo-700">
            <Building2 size={22} />
          </div>

          <p className="mt-4 text-sm text-slate-500">Account Type</p>
          <p className="mt-1 font-bold text-slate-900">
            {profile.role}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:col-span-2 xl:col-span-1">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
            <CalendarDays size={22} />
          </div>

          <p className="mt-4 text-sm text-slate-500">Membership</p>
          <p className="mt-1 font-bold text-slate-900">
            {profile.joined}
          </p>
        </div>
      </div>

      {/* Personal information */}
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 px-6 py-5 sm:px-8">
          <h2 className="text-lg font-bold text-slate-900">
            Personal Information
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Your registered account information.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 p-6 sm:grid-cols-2 sm:p-8">
          {accountDetails.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700 shadow-sm">
                <Icon size={20} />
              </div>

              <div className="min-w-0">
                <p className="text-sm text-slate-500">{label}</p>
                <p className="mt-1 break-words font-semibold text-slate-900">
                  {value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Account status */}
      <div className="flex flex-col gap-4 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 sm:flex-row sm:items-center">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-700">
          <ShieldCheck size={23} />
        </div>

        <div>
          <h3 className="font-bold text-slate-900">
            Account Information
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Your profile information is displayed here for reference.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Profile
