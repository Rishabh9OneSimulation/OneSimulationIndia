import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import brevaNeedlingImage from '../assets/Breva/Breva1.png'

const apiUrl = import.meta.env.VITE_API_URL

const BravaOrderPage = () => {
    const navigate = useNavigate()
    const [expandedSections, setExpandedSections] = useState({
        precision: false,
        benefits: false,
        features: false,
        ideal: false,
        warranty: false
    })

    const [availableCoupons, setAvailableCoupons] = useState([])
    const [couponsLoading, setCouponsLoading] = useState(false)
    const [couponInput, setCouponInput] = useState('')
    const [appliedCoupon, setAppliedCoupon] = useState(null)
    const [couponMessage, setCouponMessage] = useState(null)
    const [couponApplying, setCouponApplying] = useState(false)

    const testBravaPrice = Number(import.meta.env.VITE_TEST_BRAVA_PRICE_RUPEES)
    const BASE_PRICE = Number.isFinite(testBravaPrice) && testBravaPrice > 0 ? testBravaPrice : 100000
    const ORIGINAL_PRICE = BASE_PRICE
    const discountAmount = appliedCoupon
        ? Math.round((ORIGINAL_PRICE * appliedCoupon.percent) / 100)
        : 0
    const fullPaymentAmount = ORIGINAL_PRICE - discountAmount
    const ADVANCE_PERCENT = 25
    const advanceAmount = Math.round((BASE_PRICE * ADVANCE_PERCENT) / 100)
    const remainingAmount = BASE_PRICE - advanceAmount

    const formatCurrency = (amount) => {
        return amount.toLocaleString('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        })
    }

    const applyCoupon = async (rawCode) => {
        const code = (rawCode || '').trim().toUpperCase()
        if (!code) {
            setCouponMessage({ type: 'error', text: 'Please enter a coupon code.' })
            return
        }

        const knownPublic = availableCoupons.find((c) => c.code === code)
        if (knownPublic) {
            setAppliedCoupon(knownPublic)
            setCouponInput(knownPublic.code)
            setCouponMessage({
                type: 'success',
                text: `${knownPublic.code} applied — ${knownPublic.percent}% off!`,
            })
            return
        }

        setCouponApplying(true)
        setCouponMessage(null)
        try {
            const res = await fetch(`${apiUrl}/api/coupons/validate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    code,
                    productScope: 'brava',
                    orderAmount: BASE_PRICE,
                    payMode: 'full',
                }),
            })
            const data = await res.json()
            if (!data.success) {
                setAppliedCoupon(null)
                setCouponMessage({
                    type: 'error',
                    text: data.message || 'Invalid coupon code.',
                })
                return
            }
            setAppliedCoupon(data.coupon)
            setCouponInput(data.coupon.code)
            setCouponMessage({
                type: 'success',
                text: `${data.coupon.code} applied — ${data.coupon.percent}% off!`,
            })
        } catch (err) {
            console.error('Coupon validate failed:', err)
            setCouponMessage({
                type: 'error',
                text: 'Unable to validate coupon. Please try again.',
            })
        } finally {
            setCouponApplying(false)
        }
    }

    const removeCoupon = () => {
        setAppliedCoupon(null)
        setCouponInput('')
        setCouponMessage(null)
    }

    useEffect(() => {
        let cancelled = false
        const fetchCoupons = async () => {
            setCouponsLoading(true)
            try {
                const res = await fetch(
                    `${apiUrl}/api/coupons/public?productScope=brava`
                )
                const data = await res.json()
                if (cancelled) return
                if (data.success && Array.isArray(data.coupons)) {
                    setAvailableCoupons(data.coupons)
                } else {
                    setAvailableCoupons([])
                }
            } catch (err) {
                console.warn('Failed to fetch coupons:', err)
                if (!cancelled) setAvailableCoupons([])
            } finally {
                if (!cancelled) setCouponsLoading(false)
            }
        }
        fetchCoupons()
        return () => {
            cancelled = true
        }
    }, [])



    return (
        <section className="w-full mt-10 py-16 bg-white">
            <div className="max-w-screen-xl mx-auto px-4">
                {/* Back Button */}
                <div className="mb-8">
                    <button
                        onClick={() => {
                            navigate('/')
                            // Scroll to B.R.E.V.A spotlight section after navigation
                            setTimeout(() => {
                                const brevaSection = document.querySelector('#breva-section')
                                if (brevaSection) {
                                    brevaSection.scrollIntoView({ behavior: 'smooth' })
                                }
                            }, 100)
                        }}
                        className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors font-semibold"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Products
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Left Column - Single Premium Image matching homepage Spotlight */}
                    <div className="lg:sticky lg:top-8 lg:self-start">
                        <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-3 shadow-[0_24px_60px_rgba(15,23,42,0.12),0_0_1px_rgba(15,23,42,0.08)] md:p-4">
                            <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-slate-50 ring-1 ring-slate-200/60">
                                <img
                                    src={brevaNeedlingImage}
                                    alt="B.R.E.V.A Simulator — Breast Radiology Education, Visualization & Assessment"
                                    className="h-full w-full object-cover object-center transform hover:scale-102 transition-transform duration-500"
                                />
                            </div>
                            {/* <p className="mt-4 text-center text-xs font-medium uppercase tracking-widest text-slate-500">
                                Train with intent. Order in minutes.
                            </p> */}
                        </div>
                    </div>

                    {/* Right Column - Title & Booking Widget */}
                    <div className="space-y-8 min-h-screen">
                        {/* Title Block */}
                        <div>
                            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-2 tracking-tight">
                                B.R.E.V.A Simulator
                            </h1>
                            <p className="text-xl text-gray-600 font-medium">
                                Breast Radiology Education, Visualization & Assessment
                            </p>
                        </div>

                        {/* Description */}
                        <div className="space-y-4">
                            <p className="text-lg leading-relaxed text-gray-700">
                                B.R.E.V.A is a cutting-edge clinical simulator crafted from advanced self-healing biomaterials to replicate authentic breast density and lesions. It is designed to empower clinicians with realistic tactile feedback and precise target acquisition during ultrasound-guided interventions.
                            </p>
                        </div>

                        {/* Interactive Pricing & Coupon Calculator Widget */}
                        <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-3.5 sm:p-6 shadow-sm space-y-6">
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 mb-1 font-sans">Price Details</h3>
                                <p className="text-xs text-slate-500">Calculate your deposit & discounts before checkout.</p>
                            </div>

                            {/* Price Cards */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                <div className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 shadow-xs">
                                    <p className="text-[10px] font-semibold tracking-wide text-slate-500 uppercase">
                                        Total Price
                                    </p>
                                    <p className="mt-1 text-sm font-bold text-slate-900">
                                        {formatCurrency(BASE_PRICE)}
                                    </p>
                                    <p className="text-[9px] text-slate-400 mt-0.5">incl. GST</p>
                                </div>

                                <div className="rounded-lg border border-emerald-200 bg-emerald-50/30 px-3 py-2.5 shadow-xs">
                                    <p className="text-[10px] font-semibold tracking-wide text-emerald-700 uppercase">
                                        25% Advance
                                    </p>
                                    <p className="mt-1 text-sm font-bold text-emerald-800">
                                        {formatCurrency(advanceAmount)}
                                    </p>
                                    <p className="text-[9px] text-emerald-600/70 mt-0.5">Booking deposit</p>
                                </div>

                                <div className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 shadow-xs col-span-2 sm:col-span-1">
                                    <p className="text-[10px] font-semibold tracking-wide text-slate-500 uppercase">
                                        Remaining 75%
                                    </p>
                                    <p className="mt-1 text-sm font-bold text-slate-900">
                                        {formatCurrency(remainingAmount)}
                                    </p>
                                    <p className="text-[9px] text-slate-400 mt-0.5">On delivery</p>
                                </div>
                            </div>

                            {/* Coupons Section */}
                            <div className="space-y-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 shadow-xs">
                                <div>
                                    <div className="flex items-baseline justify-between mb-2">
                                        <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                                            AVAILABLE COUPONS
                                        </p>
                                        <p className="text-[10px] font-medium text-amber-600">
                                            Applicable on full payment only
                                        </p>
                                    </div>

                                    {couponsLoading ? (
                                        <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500">
                                            Loading available coupons…
                                        </div>
                                    ) : availableCoupons.length === 0 ? (
                                        <div className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-500">
                                            No public coupons right now. Enter private codes below.
                                        </div>
                                    ) : (
                                        <div className="space-y-2">
                                            {availableCoupons.map((c) => {
                                                const isApplied = appliedCoupon?.code === c.code
                                                return (
                                                    <div
                                                        key={c.code}
                                                        className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5"
                                                    >
                                                        <div className="min-w-0">
                                                            <p className="text-xs font-semibold text-slate-900">
                                                                {c.label}
                                                            </p>
                                                            <p className="text-[10px] text-slate-500 font-mono">
                                                                Code: {c.code}
                                                            </p>
                                                        </div>
                                                        {isApplied ? (
                                                            <button
                                                                type="button"
                                                                onClick={removeCoupon}
                                                                disabled={couponApplying}
                                                                className="shrink-0 px-2.5 py-1 rounded bg-slate-900 text-white text-[11px] font-semibold hover:bg-slate-800 transition-colors disabled:opacity-60 cursor-pointer"
                                                            >
                                                                Remove
                                                            </button>
                                                        ) : (
                                                            <button
                                                                type="button"
                                                                onClick={() => applyCoupon(c.code)}
                                                                disabled={couponApplying}
                                                                className="shrink-0 px-2.5 py-1 rounded bg-slate-900 text-white text-[11px] font-semibold hover:bg-slate-800 transition-colors disabled:opacity-60 cursor-pointer"
                                                            >
                                                                {couponApplying ? '…' : 'Apply'}
                                                            </button>
                                                        )}
                                                    </div>
                                                )
                                            })}
                                        </div>
                                    )}
                                </div>

                                <div>
                                    {(() => {
                                        const typedCodeMatchesApplied =
                                            appliedCoupon &&
                                            couponInput.trim().toUpperCase() === appliedCoupon.code

                                        const buttonElement = typedCodeMatchesApplied ? (
                                            <button
                                                type="button"
                                                onClick={removeCoupon}
                                                disabled={couponApplying}
                                                className="shrink-0 px-3.5 py-1.5 rounded-md bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors disabled:opacity-60 cursor-pointer"
                                            >
                                                Remove
                                            </button>
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={() => applyCoupon(couponInput)}
                                                disabled={couponApplying}
                                                className="shrink-0 px-3.5 py-1.5 rounded-md bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors disabled:opacity-60 cursor-pointer"
                                            >
                                                {couponApplying ? 'Applying…' : 'Apply'}
                                            </button>
                                        )

                                        return (
                                            <div className="space-y-1.5">
                                                <div className="flex items-center justify-between sm:block mb-1">
                                                    <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                                                        Have a coupon code?
                                                    </p>
                                                    <div className="sm:hidden">
                                                        {buttonElement}
                                                    </div>
                                                </div>
                                                <div className="flex gap-2">
                                                    <input
                                                        type="text"
                                                        value={couponInput}
                                                        onChange={(e) => {
                                                            setCouponInput(e.target.value)
                                                            if (couponMessage) setCouponMessage(null)
                                                        }}
                                                        placeholder="Enter code"
                                                        disabled={typedCodeMatchesApplied}
                                                        className="flex-1 px-3 py-1.5 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-xs uppercase disabled:bg-slate-100 disabled:text-slate-500"
                                                    />
                                                    <div className="hidden sm:block">
                                                        {buttonElement}
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    })()}
                                    {couponMessage && (
                                        <p
                                            className={`mt-1.5 text-xs font-medium ${couponMessage.type === 'success' ? 'text-emerald-600' : 'text-red-600'
                                                }`}
                                        >
                                            {couponMessage.text}
                                        </p>
                                    )}
                                </div>

                                {appliedCoupon && (
                                    <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-800 space-y-1">
                                        <div className="flex items-center justify-between">
                                            <span className="font-semibold">Discount ({appliedCoupon.percent}%)</span>
                                            <span className="font-semibold">− {formatCurrency(discountAmount)}</span>
                                        </div>
                                        <div className="flex items-center justify-between text-emerald-900 font-bold">
                                            <span>Full payment with coupon</span>
                                            <span>
                                                {formatCurrency(fullPaymentAmount)}{' '}
                                                <span className="text-[10px] font-normal text-emerald-700 line-through ml-1">
                                                    {formatCurrency(ORIGINAL_PRICE)}
                                                </span>
                                            </span>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-col gap-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        navigate('/brava-checkout', {
                                            state: {
                                                preAppliedCouponCode: appliedCoupon?.code || null
                                            }
                                        })
                                    }}
                                    className="w-full bg-gradient-to-r from-[#01c2cc] to-[#7a2de7] text-white px-8 py-3.5 rounded-lg font-bold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-md text-base text-center"
                                >
                                    Proceed to Booking
                                </button>
                                <button
                                    type="button"
                                    onClick={() => navigate('/download-brochure?productId=9&productName=Brava%20Simulator')}
                                    className="w-full bg-white text-[#7a2de7] border-2 border-[#7a2de7] py-2.5 rounded-lg font-semibold hover:bg-purple-50 transition-all duration-300 text-sm"
                                >
                                    Download Brochure
                                </button>
                            </div>
                        </div>

                        {/* Collapsible Accordion Sections */}
                        <div className="space-y-4">
                            {/* The Need for Precision */}
                            <div className="border border-gray-200 rounded-lg">
                                <button
                                    onClick={() => setExpandedSections(prev => ({ ...prev, precision: !prev.precision }))}
                                    className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                                >
                                    <h3 className="text-lg font-semibold text-gray-900 uppercase">
                                        THE NEED FOR PRECISION
                                    </h3>
                                    <svg
                                        className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.precision ? 'rotate-180' : ''}`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                {expandedSections.precision && (
                                    <div className="px-4 pb-4 space-y-3 text-gray-700 border-t border-gray-100 pt-3">
                                        <p>
                                            Ultrasound-guided breast interventions — such as lesion biopsy, cyst aspiration, and needle localization — demand exceptional hand-eye coordination and precision. Trainees must develop confidence in tracking the needle tip under real-time ultrasound guidance, localizing lesions in both the breast and axilla, and mastering target acquisition without compromising safety.
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Key Benefits */}
                            <div className="border border-gray-200 rounded-lg">
                                <button
                                    onClick={() => setExpandedSections(prev => ({ ...prev, benefits: !prev.benefits }))}
                                    className="flex items-center justify-between w-full p-4 text-left hover:bg-gray-50 transition-colors"
                                >
                                    <h3 className="text-lg font-semibold text-gray-900 uppercase">
                                        KEY BENEFITS
                                    </h3>
                                    <svg
                                        className={`w-5 h-5 text-gray-500 transition-transform ${expandedSections.benefits ? 'rotate-180' : ''}`}
                                        fill="none"
                                        stroke="currentColor"
                                        viewBox="0 0 24 24"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                {expandedSections.benefits && (
                                    <div className="px-4 pb-4 space-y-3 text-gray-700 border-t border-gray-100 pt-3">
                                        <ul className="list-disc list-inside space-y-1.5">
                                            <li>Realistic tissue haptics mirroring authentic breast and axillary density.</li>
                                            <li>Ultrasound-compatible with realistic target lesions for biopsy practice.</li>
                                            <li>Self-healing advanced biomaterials for repetitive needle punctures.</li>
                                            <li>Durable and portable, optimized for institutional or individual training.</li>
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default BravaOrderPage
