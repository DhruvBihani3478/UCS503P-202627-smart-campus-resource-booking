
import { useEffect, useMemo, useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import api from "../src/services/api.js"
import {
  ArrowLeft,
  CalendarDays,
  Clock,
  Users,
  CheckCircle2,
  Building2,
  LoaderCircle,
  CalendarCheck,
  ShieldCheck,
  AlertCircle
} from "lucide-react"

function BookResource() {
  const navigate = useNavigate()
  const { id: resourceId } = useParams()

  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [purpose, setPurpose] = useState("")
  const [participants, setParticipants] = useState("")

  const [slots, setSlots] = useState([])
  const [loadingSlots, setLoadingSlots] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [apiError, setApiError] = useState("")
  const [selectedSlot, setSelectedSlot] = useState(null)

  const today = new Date()

  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0")
  ].join("-")

  useEffect(() => {
    if (!resourceId) {
      setApiError("Resource ID is missing.")
      setLoadingSlots(false)
      return
    }

    let cancelled = false

    const loadSlots = async () => {
      try {
        setLoadingSlots(true)
        setApiError("")

        const response = await api.get("/slots", {
          params: {
            resourceId,
            available: true
          }
        })

        if (!cancelled) {
          console.log("Resource ID:", resourceId)
          console.log("Slots API response:", response.data)

          setSlots(response.data.slots || [])
        }
      } catch (error) {
        console.error("Unable to load slots:", error)

        if (!cancelled) {
          setApiError(
            error.response?.data?.error ||
            "Unable to load available slots. Please try again."
          )
        }
      } finally {
        if (!cancelled) setLoadingSlots(false)
      }
    }

    loadSlots()

    return () => {
      cancelled = true
    }
  }, [resourceId])

  const displayedSlots = useMemo(() => {
    if (!date) return slots

    return slots.filter((slot) => {
      if (!slot.date) return true
      return String(slot.date).slice(0, 10) === date
    })
  }, [slots, date])

  const handleDateChange = (newDate) => {
    setDate(newDate)
    setTime("")
    setSelectedSlot(null)
  }

  const handleSlotSelect = (slot) => {
    setTime(String(slot.slotId))
    setSelectedSlot(slot)

    if (slot.date) {
      setDate(String(slot.date).slice(0, 10))
    }
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setApiError("")

    if (!date || !time || !purpose.trim() || !participants) {
      setApiError("Please complete all required fields.")
      return
    }

    const participantCount = Number(participants)

    if (!Number.isInteger(participantCount) || participantCount < 1) {
      setApiError("Enter a valid participant count.")
      return
    }

    if (date < minDate) {
      setApiError("Please select today or a future date.")
      return
    }

    if (!selectedSlot) {
      setApiError("Please select an available time slot.")
      return
    }

    try {
      setSubmitting(true)

      const formData = new URLSearchParams()
      formData.append("slotId", String(selectedSlot.slotId))
      formData.append("bookingDate", date)

      await api.post("/bookings", formData, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        }
      })

      navigate("/bookings")
    } catch (error) {
      console.error("Booking submission failed:", error)

      setApiError(
        error.response?.data?.error ||
        "Booking submission failed. Please try again."
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-6xl space-y-7 pb-10">

      {/* Back navigation */}
      <button
        type="button"
        onClick={() => navigate(`/resources/${resourceId}`)}
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600"
      >
        <ArrowLeft size={18} />
        Back to resource
      </button>

      {/* Page heading */}
      <div className="rounded-2xl bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 p-6 text-white shadow-sm sm:p-8">
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/15">
          <CalendarCheck size={25} />
        </div>

        <p className="text-sm font-semibold text-blue-100">
          Resource Reservation
        </p>

        <h1 className="mt-2 text-3xl font-bold tracking-tight">
          Book a Resource
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-blue-100 sm:text-base">
          Choose your preferred date and available time slot to submit a booking request.
        </p>
      </div>

      {/* Main layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">

        {/* Booking form */}
        <div className="lg:col-span-2">
          <form
            onSubmit={handleSubmit}
            className="space-y-7 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7"
          >

            <div className="border-b border-slate-100 pb-5">
              <h2 className="text-xl font-bold text-slate-900">
                Reservation Details
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Complete the details below to continue.
              </p>
            </div>

            {/* Error */}
            {apiError && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                <AlertCircle size={19} className="mt-0.5 shrink-0" />
                <span>{apiError}</span>
              </div>
            )}

            {/* Date */}
            <div>
              <label
                htmlFor="booking-date"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Booking date
              </label>

              <div className="relative">
                <CalendarDays
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="booking-date"
                  type="date"
                  min={minDate}
                  value={date}
                  onChange={(event) =>
                    handleDateChange(event.target.value)
                  }
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
                />
              </div>

              <p className="mt-2 text-xs text-slate-400">
                Select today or a future date.
              </p>
            </div>

            {/* Available slots */}
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-sm font-semibold text-slate-700">
                    Available time slots
                  </h3>

                  <p className="mt-1 text-xs text-slate-500">
                    Select one slot for your reservation.
                  </p>
                </div>

                {selectedSlot && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                    <CheckCircle2 size={14} />
                    Slot selected
                  </span>
                )}
              </div>

              {loadingSlots ? (
                <div className="flex items-center justify-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-8 text-sm text-slate-500">
                  <LoaderCircle size={20} className="animate-spin text-blue-600" />
                  Loading available slots...
                </div>
              ) : displayedSlots.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                  <Clock
                    className="mx-auto text-slate-400"
                    size={30}
                  />

                  <p className="mt-3 font-semibold text-slate-700">
                    No slots available
                  </p>

                  <p className="mt-1 text-sm text-slate-500">
                    Try another date or check again later.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {displayedSlots.map((slot) => {
                    const active =
                      String(time) === String(slot.slotId)

                    return (
                      <button
                        key={slot.slotId}
                        type="button"
                        aria-pressed={active}
                        onClick={() => handleSlotSelect(slot)}
                        className={`flex items-center justify-between gap-3 rounded-xl border p-4 text-left transition ${
                          active
                            ? "border-blue-500 bg-blue-50 ring-2 ring-blue-100"
                            : "border-slate-200 bg-white hover:border-blue-300 hover:bg-slate-50"
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div
                            className={`rounded-lg p-2.5 ${
                              active
                                ? "bg-blue-100 text-blue-700"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            <Clock size={18} />
                          </div>

                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-slate-800">
                              {slot.startTime} – {slot.endTime}
                            </p>

                            {slot.date && (
                              <p className="mt-1 text-xs text-slate-500">
                                {String(slot.date).slice(0, 10)}
                              </p>
                            )}
                          </div>
                        </div>

                        {active && (
                          <CheckCircle2
                            size={20}
                            className="shrink-0 text-blue-600"
                          />
                        )}
                      </button>
                    )
                  })}
                </div>
              )}
            </div>

            {/* Participants */}
            <div>
              <label
                htmlFor="participants"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Number of participants
              </label>

              <div className="relative">
                <Users
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="participants"
                  type="number"
                  min="1"
                  step="1"
                  value={participants}
                  onChange={(event) =>
                    setParticipants(event.target.value)
                  }
                  placeholder="Enter participant count"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-11 pr-4 text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
                />
              </div>
            </div>

            {/* Purpose */}
            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label
                  htmlFor="purpose"
                  className="block text-sm font-semibold text-slate-700"
                >
                  Purpose of booking
                </label>

                <span className="text-xs text-slate-400">
                  {purpose.length}/500
                </span>
              </div>

              <textarea
                id="purpose"
                value={purpose}
                onChange={(event) =>
                  setPurpose(event.target.value)
                }
                rows={4}
                maxLength={500}
                placeholder="Describe the purpose of your reservation..."
                required
                className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
              />
            </div>

            {/* Submit */}
            <div className="border-t border-slate-100 pt-5">
              <button
                type="submit"
                disabled={
                  submitting ||
                  loadingSlots ||
                  !selectedSlot
                }
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
              >
                {submitting ? (
                  <>
                    <LoaderCircle
                      size={18}
                      className="animate-spin"
                    />
                    Submitting request...
                  </>
                ) : (
                  <>
                    Submit booking request
                    <CheckCircle2 size={18} />
                  </>
                )}
              </button>

              <p className="mt-3 text-center text-xs text-slate-400">
                Please review your selected date and time before submitting.
              </p>
            </div>
          </form>
        </div>

        {/* Booking Summary */}
        <aside className="h-fit overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:sticky lg:top-6">

          <div className="bg-slate-950 p-6 text-white">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white/10 p-3 text-blue-300">
                <Building2 size={23} />
              </div>

              <div>
                <p className="text-xs text-slate-400">
                  Resource
                </p>

                <h2 className="font-bold">
                  Resource #{resourceId}
                </h2>
              </div>
            </div>

            <div className="mt-6 rounded-xl bg-white/5 p-4">
              <p className="text-xs text-slate-400">
                Reservation status
              </p>

              <p className="mt-1 text-sm font-semibold text-blue-300">
                {selectedSlot
                  ? "Ready to submit"
                  : "Awaiting selection"}
              </p>
            </div>
          </div>

          <div className="space-y-5 p-6">

            <h3 className="text-sm font-bold text-slate-900">
              Booking Summary
            </h3>

            <div className="flex gap-3">
              <CalendarDays
                size={18}
                className="shrink-0 text-blue-600"
              />

              <div>
                <p className="text-xs text-slate-500">
                  Booking date
                </p>

                <p className="mt-1 break-words text-sm font-medium text-slate-800">
                  {date || "Not selected"}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Clock
                size={18}
                className="shrink-0 text-blue-600"
              />

              <div>
                <p className="text-xs text-slate-500">
                  Time slot
                </p>

                <p className="mt-1 text-sm font-medium text-slate-800">
                  {selectedSlot
                    ? `${selectedSlot.startTime} – ${selectedSlot.endTime}`
                    : "Not selected"}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Users
                size={18}
                className="shrink-0 text-blue-600"
              />

              <div>
                <p className="text-xs text-slate-500">
                  Participants
                </p>

                <p className="mt-1 text-sm font-medium text-slate-800">
                  {participants || "Not specified"}
                </p>
              </div>
            </div>

            <div className="flex gap-3">
              <Building2
                size={18}
                className="shrink-0 text-blue-600"
              />

              <div>
                <p className="text-xs text-slate-500">
                  Resource ID
                </p>

                <p className="mt-1 text-sm font-medium text-slate-800">
                  {resourceId || "Unavailable"}
                </p>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-amber-700">
                <ShieldCheck size={17} />
                Approval may be required
              </div>

              <p className="mt-2 text-xs leading-5 text-slate-500">
                Your request will be handled according to the campus booking approval process.
              </p>
            </div>
          </div>
        </aside>

      </div>
    </div>
  )
}

export default BookResource
