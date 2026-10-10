import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const formatCurrency = (amount) => {
  if (!amount && amount !== 0) return '-'
  return amount.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  })
}

const OrderSuccessPage = () => {
  const location = useLocation()
  const navigate = useNavigate()

  const {
    contactOnly = false,
    orderId,
    productName,
    name,
    email,
    contactNumber,
    location: city,
    institution,
    deliveryAddress,
    totalAmount = 100000,
    advancePercent = 25,
    paidInFull = false
  } = location.state || {}

  const advanceAmount =
    paidInFull || advancePercent >= 100
      ? totalAmount
      : Math.round((totalAmount * advancePercent) / 100)
  const remainingAmount = Math.max(0, totalAmount - advanceAmount)

  const bookingDate = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short'
  })

  return (
    <section className="w-full mt-10 py-16 bg-slate-950 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-10 flex items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-emerald-500/10 flex items-center justify-center">
              <span className="h-6 w-6 rounded-full bg-emerald-500 flex items-center justify-center">
                <svg
                  className="h-3.5 w-3.5 text-white"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10a.75.75 0 0 1-1.127.06l-4-4.5a.75.75 0 1 1 1.118-1l3.42 3.847 7.45-9.313a.75.75 0 0 1 1.052-.146z"
                    clipRule="evenodd"
                  />
                </svg>
              </span>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-[0.25em] text-emerald-400/80 uppercase">
                {contactOnly ? 'Details received' : 'Order Confirmed'}
              </p>
              <h1 className="mt-1 text-2xl md:text-3xl font-semibold text-white">
                {contactOnly
                  ? 'Thank you — we will contact you soon'
                  : 'Thank you for your booking'}
              </h1>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-200 hover:bg-emerald-500/20 hover:border-emerald-400 transition-colors"
            >
              <span>{contactOnly ? 'Print summary (PDF)' : 'Download receipt (PDF)'}</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/60 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800 hover:border-slate-600 transition-colors"
            >
              <span>Back to home</span>
            </button>
          </div>
        </div>

        <div className="bg-slate-900/70 border border-slate-800/80 rounded-2xl shadow-[0_24px_80px_rgba(15,23,42,0.85)] overflow-hidden receipt-print">
          <div className="border-b border-slate-800/80 bg-slate-900/80 px-6 py-4">
            <div className="flex items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-sky-500/10 flex items-center justify-center border border-sky-500/40">
                  <span className="text-[10px] font-semibold tracking-wide text-sky-300">
                    ONE
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-200">
                    ONE Simulation
                  </p>
                  <p className="text-[10px] text-slate-500">
                    High-fidelity medical simulation solutions
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[11px] font-semibold tracking-[0.25em] text-slate-400 uppercase">
                  {contactOnly ? 'Submitted on' : 'Booked On'}
                </p>
                <p className="mt-1 text-xs text-slate-200">{bookingDate}</p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.3em] text-slate-400 uppercase">
                  {contactOnly ? 'Enquiry summary' : 'Booking Summary'}
                </p>
                <p className="mt-1 text-sm text-slate-200">
                  Order ID{' '}
                  <span className="font-semibold text-white">
                    {orderId ? `#${orderId}` : 'Pending'}
                  </span>
                </p>
              </div>
            </div>
          </div>

          <div className="px-6 py-6 md:py-7 grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-slate-800/80 bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-950">
            <div className={contactOnly ? 'md:col-span-3 space-y-3' : 'md:col-span-2 space-y-3'}>
              <p className="text-[11px] font-semibold tracking-[0.25em] text-slate-400 uppercase">
                Product
              </p>
              <p className="text-lg font-semibold text-white">
                {productName || 'Product'}
              </p>
              <p className="text-xs text-slate-400 max-w-lg">
                {contactOnly
                  ? 'We have received your details. Our team will reach out to discuss your requirement — no online payment was taken on this step.'
                  : 'Your booking has been confirmed. Our team will connect with you to finalise delivery timelines, installation and training details.'}
              </p>
            </div>
            {!contactOnly && (
              <div className="space-y-2">
                <p className="text-[11px] font-semibold tracking-[0.22em] text-slate-400 uppercase">
                  Payment Snapshot
                </p>
                <div className="rounded-xl bg-slate-900/80 border border-emerald-500/20 px-4 py-3.5 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-400">Total value</span>
                    <span className="font-semibold text-slate-100">
                      {formatCurrency(totalAmount)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-emerald-400">
                      {paidInFull || advancePercent >= 100
                        ? 'Full payment received'
                        : `${advancePercent}% advance paid`}
                    </span>
                    <span className="font-semibold text-emerald-300">
                      {formatCurrency(advanceAmount)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-800">
                    <span className="text-slate-400">
                      {remainingAmount <= 0 ? 'Balance' : 'Remaining on delivery'}
                    </span>
                    <span className="font-semibold text-slate-100">
                      {formatCurrency(remainingAmount)}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="px-6 py-6 grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-950/80">
            <div className="space-y-2">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-slate-400 uppercase">
                Customer Details
              </p>
              <p className="text-sm font-semibold text-slate-100">
                {name || '-'}
              </p>
              <p className="text-xs text-slate-400 break-all">
                {email || '-'}
              </p>
              <p className="text-xs text-slate-400">
                {contactNumber || '-'}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-slate-400 uppercase">
                Delivery Address
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">
                {deliveryAddress || '-'}
              </p>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-semibold tracking-[0.22em] text-slate-400 uppercase">
                Company Contacts
              </p>
              <p className="text-xs text-slate-300">
                Email:{' '}
                <span className="font-medium">
                  services@onesimulation.co.in
                </span>
              </p>
              <p className="text-xs text-slate-300">
                Alternate:{' '}
                <span className="font-medium">
                  info@onelearninghealthcare.com
                </span>
              </p>
              <p className="text-xs text-slate-300">
                Website:{' '}
                <span className="font-medium">
                  www.onesimulation.co.in
                </span>
              </p>
            </div>
          </div>

          <div className="px-6 py-4 border-t border-slate-800/80 bg-slate-950/90 flex flex-col md:flex-row md:items-center md:justify-between gap-3 no-print">
            <p className="text-[11px] text-slate-500 max-w-xl">
              {contactOnly ? (
                <>
                  A confirmation has been sent to your email. For urgent queries, contact{' '}
                  <span className="font-medium text-slate-300">services@onesimulation.co.in</span>.
                </>
              ) : (
                <>
                  You&apos;ll also receive a detailed confirmation email shortly with all
                  booking details and next steps. For any urgent queries, please reach out
                  to our team at{' '}
                  <span className="font-medium text-slate-300">
                    services@onesimulation.co.in
                  </span>
                  .
                </>
              )}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-medium text-emerald-200 hover:bg-emerald-500/20 hover:border-emerald-400 transition-colors"
              >
                {contactOnly ? 'Print summary' : 'Download receipt'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/')}
                className="inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-950/40 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-900 hover:border-slate-500 transition-colors"
              >
                Back to home
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default OrderSuccessPage

