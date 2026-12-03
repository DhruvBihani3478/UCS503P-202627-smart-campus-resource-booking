
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  ArrowRight,
  Eye,
  EyeOff,
  GraduationCap,
  LockKeyhole,
  Mail,
  UserRound,
  Sparkles
} from "lucide-react"

import { useAuth } from "../context/AuthContext"


// Gmail address validation
function isGmail(email) {
  return /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@gmail\.com$/i.test(
    email.trim()
  )
}


// Reusable page design
function AuthLayout({ children, heading, description }) {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 sm:p-6">

      <div className="w-full max-w-6xl min-h-[650px] grid lg:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-2xl">

        {/* Left visual panel */}

        <div className="hidden lg:flex relative flex-col justify-between overflow-hidden p-12 bg-gradient-to-br from-blue-700 via-indigo-700 to-slate-950 text-white">

          <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-blue-400/20 blur-3xl" />

          <div className="absolute bottom-0 -left-20 w-80 h-80 rounded-full bg-indigo-400/20 blur-3xl" />

          <div className="relative z-10">

            <div className="flex items-center gap-3">

              <div className="w-12 h-12 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center">
                <GraduationCap size={28} />
              </div>

              <div>
                <h1 className="text-xl font-bold">
                  Resource Hub
                </h1>

                <p className="text-sm text-blue-200">
                  Smart Campus Booking
                </p>
              </div>

            </div>

          </div>


          <div className="relative z-10">

            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-sm mb-6">
              <Sparkles size={16} />
              Your campus, organized
            </div>

            <h2 className="text-5xl font-bold leading-tight">
              Make your
              <br />
              campus work
              <br />
              <span className="text-blue-200">
                for you.
              </span>
            </h2>

            <p className="text-blue-100 mt-6 max-w-sm leading-7">
              Book study spaces, explore campus resources,
              and manage your academic schedule from one
              simple platform.
            </p>


            <div className="grid grid-cols-3 gap-3 mt-10">

              {[
                "Study spaces",
                "Equipment",
                "Bookings"
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-xl border border-white/15 bg-white/10 p-3 text-center text-sm"
                >
                  {item}
                </div>
              ))}

            </div>

          </div>


          <p className="relative z-10 text-sm text-blue-200">
            Built for your campus community
          </p>

        </div>


        {/* Right form panel */}

        <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-14">

          <div className="lg:hidden flex items-center gap-3 mb-8">

            <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center">
              <GraduationCap size={25} />
            </div>

            <div>
              <h1 className="font-bold text-slate-900">
                Resource Hub
              </h1>

              <p className="text-xs text-slate-500">
                Campus Booking
              </p>
            </div>

          </div>


          <p className="text-sm font-bold tracking-widest text-blue-600 mb-3">
            SMART CAMPUS
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">
            {heading}
          </h2>

          <p className="text-slate-500 mt-3 mb-8 leading-6">
            {description}
          </p>

          {children}

        </div>

      </div>

    </div>
  )
}


// Gmail field
function GmailField({ value, onChange }) {
  return (
    <label className="block">

      <span className="text-sm font-semibold text-slate-700">
        Gmail address
      </span>

      <div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 px-4 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-50">

        <Mail size={19} className="text-slate-400 shrink-0" />

        <input
          type="email"
          value={value}
          onChange={onChange}
          placeholder="you@gmail.com"
          autoComplete="email"
          required
          className="w-full py-3.5 outline-none text-slate-900 placeholder:text-slate-400 bg-transparent"
        />

      </div>

    </label>
  )
}


// Password field
function PasswordField({
  label,
  value,
  onChange,
  autoComplete
}) {
  const [visible, setVisible] = useState(false)

  return (
    <label className="block">

      <span className="text-sm font-semibold text-slate-700">
        {label}
      </span>

      <div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 px-4 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-50">

        <LockKeyhole size={19} className="text-slate-400 shrink-0" />

        <input
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder="Enter your password"
          autoComplete={autoComplete}
          required
          className="w-full py-3.5 outline-none text-slate-900 placeholder:text-slate-400 bg-transparent"
        />

        <button
          type="button"
          onClick={() => setVisible((previous) => !previous)}
          className="text-slate-400 hover:text-slate-700 transition"
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? <EyeOff size={19} /> : <Eye size={19} />}
        </button>

      </div>

    </label>
  )
}


// ================================
// Sign In Page
// ================================

export function SignIn() {
  const { login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError("")

    const cleanEmail = email.trim().toLowerCase()

    if (!isGmail(cleanEmail)) {
      setError("Please enter a valid Gmail address ending in @gmail.com.")
      return
    }

    if (!password) {
      setError("Please enter your password.")
      return
    }

    setBusy(true)

    try {
      await login(cleanEmail, password)

      navigate("/", { replace: true })
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Sign in failed. Please check your email and password."
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthLayout
      heading="Welcome back"
      description="Sign in to access your campus resources and bookings."
    >

      <form onSubmit={handleSubmit} className="space-y-5">

        <GmailField
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <PasswordField
          label="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
        />


        {error && (
          <div className="rounded-xl bg-red-50 border border-red-100 p-3 text-sm text-red-700">
            {error}
          </div>
        )}


        <button
          type="submit"
          disabled={busy}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 shadow-lg shadow-blue-600/20 transition"
        >
          {busy ? "Signing in..." : "Sign in"}

          {!busy && <ArrowRight size={18} />}
        </button>

      </form>


      <div className="flex items-center gap-3 my-7">
        <div className="h-px bg-slate-200 flex-1" />
        <span className="text-xs text-slate-400">
          NEW TO RESOURCE HUB?
        </span>
        <div className="h-px bg-slate-200 flex-1" />
      </div>


      <p className="text-center text-sm text-slate-500">
        Don't have an account?{" "}

        <Link
          to="/register"
          className="font-semibold text-blue-600 hover:text-blue-700"
        >
          Create account
        </Link>
      </p>

    </AuthLayout>
  )
}


// ================================
// Registration Page
// ================================

export function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [error, setError] = useState("")
  const [busy, setBusy] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError("")

    const cleanName = name.trim()
    const cleanEmail = email.trim().toLowerCase()

    if (cleanName.length < 2) {
      setError("Please enter your full name.")
      return
    }

    if (!isGmail(cleanEmail)) {
      setError("Registration requires a Gmail address ending in @gmail.com.")
      return
    }

    if (password.length < 8) {
      setError("Your password must be at least 8 characters long.")
      return
    }

    if (password !== confirmPassword) {
      setError("Your passwords do not match.")
      return
    }

    setBusy(true)

    try {
      await register(cleanName, cleanEmail, password)

      navigate("/login", {
        replace: true,
        state: {
          registered: true
        }
      })
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      )
    } finally {
      setBusy(false)
    }
  }

  return (
    <AuthLayout
      heading="Create your account"
      description="Join your campus community and manage your bookings."
    >

      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Full name */}

        <label className="block">

          <span className="text-sm font-semibold text-slate-700">
            Full name
          </span>

          <div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 px-4 transition focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-50">

            <UserRound size={19} className="text-slate-400 shrink-0" />

            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter your full name"
              autoComplete="name"
              required
              className="w-full py-3.5 outline-none text-slate-900 placeholder:text-slate-400 bg-transparent"
            />

          </div>

        </label>


        <GmailField
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />


        <PasswordField
          label="Create password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="new-password"
        />


        <PasswordField
          label="Confirm password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          autoComplete="new-password"
        />


        <p className="text-xs text-slate-500 leading-5">
          Use at least 8 characters. Choose a password you don't use for other accounts.
        </p>


        {error && (
          <div className="rounded-xl bg-red-50 border border-red-100 p-3 text-sm text-red-700">
            {error}
          </div>
        )}


        <button
          type="submit"
          disabled={busy}
          className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold py-3.5 shadow-lg shadow-blue-600/20 transition"
        >
          {busy ? "Creating account..." : "Create account"}

          {!busy && <ArrowRight size={18} />}
        </button>

      </form>


      <div className="flex items-center gap-3 my-6">
        <div className="h-px bg-slate-200 flex-1" />
        <span className="text-xs text-slate-400">
          ALREADY REGISTERED?
        </span>
        <div className="h-px bg-slate-200 flex-1" />
      </div>


      <p className="text-center text-sm text-slate-500">
        Already have an account?{" "}

        <Link
          to="/login"
          className="font-semibold text-blue-600 hover:text-blue-700"
        >
          Sign in
        </Link>
      </p>

    </AuthLayout>
  )
}
