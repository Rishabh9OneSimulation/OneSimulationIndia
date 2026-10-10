import React, { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { signInWithPopup } from 'firebase/auth'
import { auth, googleProvider, isFirebaseConfigured } from '../firebase'
import { digitsOnlyMax10 } from '../utils/phoneInput'

const apiUrl = import.meta.env.VITE_API_URL

/** Same checkout + payment flow as Bull's Eye; only product name, scope, and price differ. */
const PAID_CHECKOUT_BY_PATH = {
  '/bull-eye-checkout': {
    productName: "Bull's Eye Simulator",
    couponScope: 'bulls_eye',
    defaultPrice: 225000,
    testPrice: () => Number(import.meta.env.VITE_TEST_PAYMENT_PRICE_RUPEES),
  },
  '/brava-checkout': {
    productName: 'B.R.E.V.A',
    couponScope: 'brava',
    defaultPrice: 100000,
    testPrice: () => Number(import.meta.env.VITE_TEST_BRAVA_PRICE_RUPEES),
  },
}

function resolvePaidBasePrice(pathname) {
  const cfg = PAID_CHECKOUT_BY_PATH[pathname]
  if (!cfg) return 100000
  const test = cfg.testPrice()
  return Number.isFinite(test) && test > 0 ? test : cfg.defaultPrice
}

const GoogleGIcon = () => (
  <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
    />
  </svg>
)

const CheckoutPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const paidCheckout = PAID_CHECKOUT_BY_PATH[location.pathname] ?? null
  const isPaidCheckout = Boolean(paidCheckout)
  const [googleLoading, setGoogleLoading] = useState(false)
  const [showDepositModal, setShowDepositModal] = useState(false)
  /** Bull's Eye: last chosen pay path — used for incomplete-checkout leads if user dismisses Razorpay */
  const [bullsEyePayMode, setBullsEyePayMode] = useState('deposit')
  const [pendingOrderId, setPendingOrderId] = useState(null)
  const [availableCoupons, setAvailableCoupons] = useState([])
  const [couponsLoading, setCouponsLoading] = useState(false)
  const [couponInput, setCouponInput] = useState('')
  const [appliedCoupon, setAppliedCoupon] = useState(null)
  const [couponMessage, setCouponMessage] = useState(null)
  const [couponApplying, setCouponApplying] = useState(false)
  const paymentCapturedRef = useRef(false)
  const unfinishedBullLeadSavedRef = useRef(false)
  const [formData, setFormData] = useState({
    productName: '',
    name: '',
    email: '',
    contactNumber: '',
    message: '',
    location: '',
    institution: '',
    deliveryAddress: '',
    acceptTerms: false
  })

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    if (name === 'contactNumber') {
      setFormData((prev) => ({ ...prev, contactNumber: digitsOnlyMax10(value) }))
      return
    }
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const applyCoupon = async (rawCode) => {
    const code = (rawCode || '').trim().toUpperCase()
    if (!code) {
      setCouponMessage({ type: 'error', text: 'Please enter a coupon code.' })
      return
    }

    // Fast path: if the user picked a coupon from the already-fetched public
    // list, apply it locally — we already trust the public list, so we don't
    // need a second roundtrip just to confirm it. The order-submit endpoint
    // will re-validate anyway (defense in depth).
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
          productScope: paidCheckout?.couponScope || 'all',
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
    if (!paidCheckout) return
    let cancelled = false
    const fetchCoupons = async () => {
      setCouponsLoading(true)
      try {
        const res = await fetch(
          `${apiUrl}/api/coupons/public?productScope=${paidCheckout.couponScope}`
        )
        const data = await res.json()
        if (cancelled) return
        const list =
          data.success && Array.isArray(data.coupons) ? data.coupons : []
        setAvailableCoupons(list)
        const passedCode = location.state?.preAppliedCouponCode
        if (passedCode) {
          const knownPublic = list.find((c) => c.code === passedCode)
          if (knownPublic) {
            setAppliedCoupon(knownPublic)
            setCouponInput(knownPublic.code)
            setCouponMessage({
              type: 'success',
              text: `${knownPublic.code} applied — ${knownPublic.percent}% off!`,
            })
          } else {
            try {
              const validateRes = await fetch(`${apiUrl}/api/coupons/validate`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  code: passedCode,
                  productScope: paidCheckout.couponScope,
                  orderAmount: BASE_PRICE,
                  payMode: 'full',
                }),
              })
              const validateData = await validateRes.json()
              if (validateData.success && !cancelled) {
                setAppliedCoupon(validateData.coupon)
                setCouponInput(validateData.coupon.code)
                setCouponMessage({
                  type: 'success',
                  text: `${validateData.coupon.code} applied — ${validateData.coupon.percent}% off!`,
                })
              }
            } catch (err) {
              console.warn('Failed to validate passed private coupon:', err)
            }
          }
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
  }, [location.pathname, location.state, paidCheckout?.couponScope])

  const handleGoogleSignIn = async () => {
    if (!auth) return
    setGoogleLoading(true)
    try {
      const result = await signInWithPopup(auth, googleProvider)
      const u = result.user
      const name = u.displayName?.trim() || ''
      const email = u.email?.trim() || ''
      setFormData((prev) => ({
        ...prev,
        ...(name ? { name } : {}),
        ...(email ? { email } : {}),
      }))
    } catch (err) {
      const code = err?.code
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        return
      }
      alert(err?.message || 'Google sign-in failed. Please try again.')
    } finally {
      setGoogleLoading(false)
    }
  }

  // Pre-initialize payment mode if passed via navigation state
  useEffect(() => {
    if (location.state?.selectedPayMode) {
      setBullsEyePayMode(location.state.selectedPayMode)
    }
  }, [location.state])

  const BASE_PRICE = isPaidCheckout ? resolvePaidBasePrice(location.pathname) : 2
  // Coupon discount applies ONLY on full payment, not on the advance/deposit path.
  const ORIGINAL_PRICE = BASE_PRICE
  const discountAmount = appliedCoupon
    ? Math.round((ORIGINAL_PRICE * appliedCoupon.percent) / 100)
    : 0
  const fullPaymentAmount = ORIGINAL_PRICE - discountAmount
  const ADVANCE_PERCENT = 25
  const advanceAmount = Math.round((BASE_PRICE * ADVANCE_PERCENT) / 100)
  const remainingAmount = BASE_PRICE - advanceAmount

  const paidCheckoutPricingForMode = (mode) =>
    mode === 'full'
      ? {
        advancePercent: 100,
        advanceAmount: fullPaymentAmount,
        remainingAmount: 0,
        totalAmount: fullPaymentAmount,
        couponApplied: !!appliedCoupon,
      }
      : {
        advancePercent: ADVANCE_PERCENT,
        advanceAmount: advanceAmount,
        remainingAmount: remainingAmount,
        totalAmount: BASE_PRICE,
        couponApplied: false,
      }

  const formatCurrency = (amount) => {
    return amount.toLocaleString('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    })
  }

  /** Bull's Eye: save form to product_orders when payment is not completed (lead). */
  const saveBullsEyeUnfinishedLead = async (paymentIncompleteReason) => {
    if (!isPaidCheckout) return
    if (paymentCapturedRef.current || unfinishedBullLeadSavedRef.current) return
    try {
      const pricing = paidCheckoutPricingForMode(bullsEyePayMode)
      const {
        advancePercent: ap,
        advanceAmount: aa,
        remainingAmount: ra,
        totalAmount: tot,
        couponApplied,
      } = pricing
      const response = await fetch(`${apiUrl}/api/order/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productName: getProductName(),
          name: formData.name,
          email: formData.email,
          contactNumber: formData.contactNumber,
          message: formData.message,
          location: formData.location,
          institution: formData.institution,
          deliveryAddress: formData.deliveryAddress,
          acceptTerms: formData.acceptTerms,
          orderId: pendingOrderId,
          totalAmount: tot,
          originalAmount: ORIGINAL_PRICE,
          couponCode: couponApplied ? appliedCoupon?.code || null : null,
          couponPercent: couponApplied ? appliedCoupon?.percent || 0 : 0,
          discountAmount: couponApplied ? discountAmount : 0,
          advancePercent: ap,
          advanceAmount: aa,
          remainingAmount: ra,
          bullsEyeIncompleteCheckout: true,
          paymentIncompleteReason,
        }),
      })
      const result = await response.json()
      if (result.success) unfinishedBullLeadSavedRef.current = true
    } catch (e) {
      console.warn('Bull lead save failed:', e)
    }
  }

  /** Contact-only checkout (all products except Bull's Eye): save + email, no payment */
  const submitContactEnquiry = async () => {
    const orderData = {
      ...formData,
      productName: getProductName()
    }

    try {
      const response = await fetch(`${apiUrl}/api/order/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productName: orderData.productName,
          name: orderData.name,
          email: orderData.email,
          contactNumber: orderData.contactNumber,
          message: orderData.message,
          location: orderData.location,
          institution: orderData.institution,
          deliveryAddress: orderData.deliveryAddress,
          acceptTerms: orderData.acceptTerms,
          contactOnly: true
        })
      })

      const result = await response.json()

      if (result.success) {
        navigate('/order-success', {
          state: {
            contactOnly: true,
            orderId: result.orderId,
            productName: orderData.productName,
            name: orderData.name,
            email: orderData.email,
            contactNumber: orderData.contactNumber,
            location: orderData.location,
            institution: orderData.institution,
            deliveryAddress: orderData.deliveryAddress
          }
        })
      } else {
        alert('Error: ' + result.message)
      }
    } catch (error) {
      console.error('❌ Backend connection error:', error)
      alert('Connection error. Please try again.')
    }
  }

  const submitOrder = async (paymentInfo, pricing) => {
    const orderData = {
      ...formData,
      productName: getProductName()
    }
    const effectivePricing = pricing || paidCheckoutPricingForMode('deposit')
    const {
      advancePercent: ap,
      advanceAmount: aa,
      remainingAmount: ra,
      totalAmount: tot,
      couponApplied,
    } = effectivePricing

    try {
      const response = await fetch(`${apiUrl}/api/order/submit`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          productName: orderData.productName,
          name: orderData.name,
          email: orderData.email,
          contactNumber: orderData.contactNumber,
          message: orderData.message,
          location: orderData.location,
          institution: orderData.institution,
          deliveryAddress: orderData.deliveryAddress,
          acceptTerms: orderData.acceptTerms,
          orderId: pendingOrderId,
          totalAmount: tot,
          originalAmount: ORIGINAL_PRICE,
          couponCode: couponApplied ? appliedCoupon?.code || null : null,
          couponPercent: couponApplied ? appliedCoupon?.percent || 0 : 0,
          discountAmount: couponApplied ? discountAmount : 0,
          advancePercent: ap,
          advanceAmount: aa,
          remainingAmount: ra,
          payment: paymentInfo || null
        })
      })

      const result = await response.json()

      if (result.success) {
        console.log('✅ Order submitted successfully:', result)
        navigate('/order-success', {
          state: {
            contactOnly: false,
            orderId: result.orderId,
            productName: orderData.productName,
            name: orderData.name,
            email: orderData.email,
            contactNumber: orderData.contactNumber,
            location: orderData.location,
            institution: orderData.institution,
            deliveryAddress: orderData.deliveryAddress,
            totalAmount: tot,
            advancePercent: ap,
            paidInFull: ap >= 100,
            ...(couponApplied
              ? {
                couponCode: appliedCoupon?.code,
                couponPercent: appliedCoupon?.percent,
                discountAmount,
                originalAmount: ORIGINAL_PRICE,
              }
              : {}),
          }
        })
      } else {
        alert('Error: ' + result.message)
      }

    } catch (error) {
      console.error('❌ Backend connection error:', error)
      alert('Connection error. Please try again.')
    }
  }

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true)
        return
      }
      const script = document.createElement('script')
      script.src = 'https://checkout.razorpay.com/v1/checkout.js'
      script.onload = () => resolve(true)
      script.onerror = () => resolve(false)
      document.body.appendChild(script)
    })
  }

  const handleRazorpayPayment = async (pricing) => {
    const { advancePercent: payPct, advanceAmount: payRupee, remainingAmount: payRemaining } =
      pricing
    const amountPaise = payRupee * 100

    const scriptLoaded = await loadRazorpayScript()
    if (!scriptLoaded) {
      await saveBullsEyeUnfinishedLead('razorpay_script_failed')
      alert('Razorpay SDK failed to load. Please check your connection.')
      return
    }

    try {
      const createOrderRes = await fetch(`${apiUrl}/api/payment/create-order`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          amount: amountPaise,
          currency: 'INR',
          notes: {
            productName: getProductName(),
            customerName: formData.name,
            email: formData.email,
            contactNumber: formData.contactNumber,
            payType: payPct >= 100 ? 'full' : 'deposit',
            ...(payPct >= 100 && appliedCoupon
              ? {
                couponCode: appliedCoupon.code,
                couponPercent: String(appliedCoupon.percent),
                discountAmount: String(discountAmount),
                originalAmount: String(ORIGINAL_PRICE),
              }
              : {}),
          },
        }),
      })

      if (!createOrderRes.ok) {
        const text = await createOrderRes.text()
        let message = 'Unable to start payment at the moment.'
        try {
          const parsed = JSON.parse(text)
          if (parsed?.message) message = parsed.message
        } catch (_e) {
          if (text) message = text
        }
        await saveBullsEyeUnfinishedLead('payment_order_create_http_error')
        alert(message)
        return
      }

      const orderResult = await createOrderRes.json()

      if (!orderResult.success) {
        await saveBullsEyeUnfinishedLead('payment_order_create_failed')
        alert('Unable to start payment: ' + (orderResult.message || 'Unknown error'))
        return
      }

      const { order, keyId } = orderResult

      const options = {
        key: keyId,
        amount: order.amount,
        currency: order.currency,
        name: 'ONE Simulation',
        description:
          payPct >= 100
            ? `Full payment for ${getProductName()}`
            : `${payPct}% advance for ${getProductName()}`,
        order_id: order.id,
        prefill: {
          name: formData.name,
          email: formData.email,
          contact: formData.contactNumber,
        },
        notes: order.notes || {},
        theme: {
          color: '#01c2cc',
        },
        handler: async function (response) {
          // Skip the separate /api/payment/verify roundtrip — /api/order/submit
          // does the exact same signature check before saving the row, so this
          // was just an extra round-trip that delayed the success screen.
          try {
            paymentCapturedRef.current = true
            await submitOrder(response, pricing)
          } catch (err) {
            console.error('❌ Order submit after payment failed:', err)
            await saveBullsEyeUnfinishedLead('order_submit_error')
            alert('Order save failed. Please contact support with your payment details.')
          }
        },
        modal: {
          ondismiss: function () {
            void saveBullsEyeUnfinishedLead('razorpay_dismissed')
          },
        },
      }

      const rzp = new window.Razorpay(options)
      rzp.open()
    } catch (error) {
      console.error('❌ Error starting Razorpay payment:', error)
      await saveBullsEyeUnfinishedLead('razorpay_start_error')
      alert('Unable to start payment. Please try again.')
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!formData.name.trim()) {
      alert('Please enter your name.')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      alert('Please enter a valid email address.')
      return
    }

    const phoneDigits = formData.contactNumber.replace(/\D/g, '')
    if (phoneDigits.length !== 10) {
      alert('Please enter a valid 10-digit mobile number.')
      return
    }

    if (!formData.acceptTerms) {
      alert('Please accept the terms and conditions')
      return
    }

    // Only Bull's Eye and B.R.E.V.A: draft + advance payment modal + Razorpay
    if (isPaidCheckout) {
      const draftData = {
        ...formData,
        productName: getProductName(),
        totalAmount: BASE_PRICE,
        originalAmount: ORIGINAL_PRICE,
        advancePercent: ADVANCE_PERCENT,
        advanceAmount,
        remainingAmount
      }

      fetch(`${apiUrl}/api/order/draft`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(draftData)
      })
        .then(res => res.json())
        .then(data => {
          if (data.success) {
            paymentCapturedRef.current = false
            unfinishedBullLeadSavedRef.current = false
            setBullsEyePayMode('deposit')
            setPendingOrderId(data.orderId)
            setShowDepositModal(true)
          } else {
            alert(data.message || 'Unable to create order. Please try again.')
          }
        })
        .catch(err => {
          console.error('❌ Error creating draft order:', err)
          alert('Unable to create order. Please try again.')
        })
      return
    }

    // All other products: enquiry only (no payment gateway)
    submitContactEnquiry()
  }

  const getProductName = () => {
    if (paidCheckout?.productName) return paidCheckout.productName
    const path = location.pathname
    const urlParams = new URLSearchParams(location.search)
    const selectedProduct = urlParams.get('product')

    switch (path) {
      case '/radiation-free-ct-checkout': return 'Radiation-Free CT Simulator'
      case '/suture-mimix-checkout': return 'Suture Mimix'
      case '/fetal-therapy-checkout':
        if (selectedProduct) return selectedProduct
        return 'Fetal Therapy Skill Lab'
      case '/msk-intervention-checkout': return 'MSK Inject Series - Upper Limb Simulator'
      default: return 'Product'
    }
  }

  return (
    <section className="w-full mt-10 py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4">
        {/* Back Button */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors font-semibold"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Product
          </button>
        </div>

        {/* Checkout Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Checkout
          </h1>
          <p className="text-xl text-gray-600">
            Complete your order for <span className="font-semibold text-blue-600">{getProductName()}</span>
          </p>
        </div>

        {/* Checkout Form */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="pb-6 border-b border-gray-200">
              <p className="text-sm font-semibold text-gray-700 mb-1">
                Sign in with Google
              </p>
              <p className="text-xs text-gray-500 mb-3">
                Optional — pre-fill your name and email from your Google account.
              </p>
              {isFirebaseConfigured && auth ? (
                <button
                  type="button"
                  onClick={handleGoogleSignIn}
                  disabled={googleLoading}
                  className="flex w-full items-center justify-center gap-3 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition-colors disabled:opacity-60 disabled:cursor-wait"
                >
                  <GoogleGIcon />
                  {googleLoading ? 'Signing in…' : 'Sign in with Google'}
                </button>
              ) : (
                <button
                  type="button"
                  disabled
                  title="Add Firebase env vars (VITE_FIREBASE_*) to app .env"
                  className="flex w-full items-center justify-center gap-3 rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm font-medium text-gray-600 shadow-sm opacity-70 cursor-not-allowed"
                >
                  <GoogleGIcon />
                  Sign in with Google
                </button>
              )}
            </div>

            {/* Name */}
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Enter your full name"
              />
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                Email *
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Enter your email address"
              />
            </div>

            {/* Contact Number */}
            <div>
              <label htmlFor="contactNumber" className="block text-sm font-semibold text-gray-700 mb-2">
                Contact Number * <span className="font-normal text-gray-500">(10 digits)</span>
              </label>
              <input
                type="tel"
                id="contactNumber"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleInputChange}
                required
                minLength={10}
                maxLength={10}
                inputMode="numeric"
                pattern="[0-9]{10}"
                autoComplete="tel"
                title="10-digit mobile number (numbers only)"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="10-digit mobile number"
              />
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows="4"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
                placeholder="Any additional requirements or questions..."
              />
            </div>

            {/* Location/City */}
            <div>
              <label htmlFor="location" className="block text-sm font-semibold text-gray-700 mb-2">
                Location/City *
              </label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Enter your city/location"
              />
            </div>

            {/* Institution/Organization */}
            <div>
              <label htmlFor="institution" className="block text-sm font-semibold text-gray-700 mb-2">
                Institution/Organization *
              </label>
              <input
                type="text"
                id="institution"
                name="institution"
                value={formData.institution}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors"
                placeholder="Enter your institution or organization name"
              />
            </div>

            {/* Delivery Address */}
            <div>
              <label htmlFor="deliveryAddress" className="block text-sm font-semibold text-gray-700 mb-2">
                Delivery Address *
              </label>
              <textarea
                id="deliveryAddress"
                name="deliveryAddress"
                value={formData.deliveryAddress}
                onChange={handleInputChange}
                required
                rows="3"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors resize-none"
                placeholder="Enter your complete delivery address"
              />
            </div>

            {/* Terms and Conditions */}
            <div className="flex items-start space-x-3">
              <input
                type="checkbox"
                id="acceptTerms"
                name="acceptTerms"
                checked={formData.acceptTerms}
                onChange={handleInputChange}
                required
                className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <label htmlFor="acceptTerms" className="text-sm text-gray-700">
                I accept all the terms and conditions *
              </label>
            </div>

            {/* Submit Button */}
            <div className="pt-6">
              <button
                type="submit"
                className="w-full bg-linear-to-r from-[#01c2cc] to-[#7a2de7] text-white py-4 px-8 rounded-lg font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 shadow-lg text-lg"
              >
                {isPaidCheckout ? 'Place your order' : 'Submit details'}
              </button>
            </div>
          </form>
        </div>

        {showDepositModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
            <div className="relative bg-linear-to-br from-white via-slate-50 to-slate-100 rounded-2xl shadow-[0_25px_60px_rgba(15,23,42,0.45)] max-w-lg w-full mx-4 p-8 border border-white/60 max-h-[90vh] flex flex-col">
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-linear-to-r from-[#01c2cc] to-[#7a2de7] text-white text-xs font-semibold px-4 py-1 rounded-full shadow-md tracking-[0.2em] uppercase">
                Secure Booking
              </div>

              <h2 className="mt-2 text-2xl md:text-3xl font-semibold text-slate-900 mb-3 shrink-0">
                Advance Payment Policy
              </h2>

              {/* Scrollable Dynamic Body */}
              <div className="overflow-y-auto pr-1 flex-1 min-h-0 space-y-4 mb-4 scrollbar-thin">
                <div className="mb-6 rounded-xl border border-slate-200 bg-white/80 px-5 py-4 shadow-sm">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                      Product
                    </span>
                    <span className="text-sm font-semibold text-slate-800">
                      {getProductName()}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                    <div className="rounded-lg bg-slate-50 px-3 py-2.5">
                      <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                        Total Price
                      </p>
                      <p className="mt-1 text-base font-semibold text-slate-900">
                        {formatCurrency(BASE_PRICE)}
                      </p>
                      <p className="text-[10px] text-slate-500 mt-0.5">incl. GST</p>
                    </div>
                    <div className="rounded-lg bg-emerald-50 px-3 py-2.5">
                      <p className="text-[11px] font-semibold tracking-wide text-emerald-600 uppercase">
                        25% Advance
                      </p>
                      <p className="mt-1 text-base font-semibold text-emerald-700">
                        {formatCurrency(advanceAmount)}
                      </p>
                    </div>
                    <div className="rounded-lg bg-slate-50 px-3 py-2.5">
                      <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                        Remaining 75% on delivery
                      </p>
                      <p className="mt-1 text-base font-semibold text-slate-900">
                        {formatCurrency(remainingAmount)}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Coupon Section */}
                {location.state?.preAppliedCouponCode && appliedCoupon ? (
                  <div className="mb-6 space-y-3 rounded-xl border border-emerald-200 bg-emerald-50/20 px-5 py-4 shadow-xs">
                    <div className="flex items-center gap-2 text-emerald-800">
                      <svg className="w-4 h-4 shrink-0 text-emerald-600 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                      <p className="text-xs font-bold uppercase tracking-wide">
                        Pre-Applied Landing Page Coupon
                      </p>
                    </div>
                    <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-800 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">
                          Discount ({appliedCoupon.percent}%)
                        </span>
                        <span className="font-semibold">
                          − {formatCurrency(discountAmount)}
                        </span>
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
                      <p className="text-[10px] text-emerald-700 pt-1 leading-relaxed">
                        Tip: choose <span className="font-semibold">Pay full amount</span> below to use this discount. The 25% deposit option is charged on the original price.
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="mb-6 space-y-3 rounded-xl border border-slate-200 bg-white/80 px-5 py-4 shadow-sm">
                    <div>
                      <div className="flex items-baseline justify-between mb-2">
                        <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                          Available coupons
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
                          No public coupons right now. If you have a private code, enter it below.
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {availableCoupons.map((coupon) => {
                            const isApplied = appliedCoupon?.code === coupon.code
                            return (
                              <div
                                key={coupon.code}
                                className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2"
                              >
                                <div className="min-w-0">
                                  <p className="text-sm font-semibold text-slate-900">
                                    {coupon.label}
                                  </p>
                                  <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                                    Code: {coupon.code}
                                  </p>
                                </div>
                                {isApplied ? (
                                  <button
                                    type="button"
                                    onClick={removeCoupon}
                                    disabled={couponApplying}
                                    className="shrink-0 px-3 py-1.5 rounded-md bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors disabled:opacity-60"
                                  >
                                    Remove
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => applyCoupon(coupon.code)}
                                    disabled={couponApplying}
                                    className="shrink-0 px-3 py-1.5 rounded-md bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors disabled:opacity-60"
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
                            className="shrink-0 px-4 py-2 rounded-md bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors disabled:opacity-60"
                          >
                            Remove
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => applyCoupon(couponInput)}
                            disabled={couponApplying}
                            className="shrink-0 px-4 py-2 rounded-md bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors disabled:opacity-60"
                          >
                            {couponApplying ? 'Applying…' : 'Apply'}
                          </button>
                        )

                        return (
                          <div className="space-y-2">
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
                                className="flex-1 px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-sm uppercase disabled:bg-slate-100 disabled:text-slate-500"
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
                          className={`mt-2 text-xs font-medium ${couponMessage.type === 'success'
                            ? 'text-emerald-600'
                            : 'text-red-600'
                            }`}
                        >
                          {couponMessage.text}
                        </p>
                      )}
                    </div>

                    {appliedCoupon && (
                      <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-800 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-semibold">
                            Discount ({appliedCoupon.percent}%)
                          </span>
                          <span className="font-semibold">
                            − {formatCurrency(discountAmount)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-emerald-900">
                          <span className="font-semibold">Full payment with coupon</span>
                          <span className="font-semibold">
                            {formatCurrency(fullPaymentAmount)}{' '}
                            <span className="text-[10px] font-normal text-emerald-700 line-through ml-1">
                              {formatCurrency(ORIGINAL_PRICE)}
                            </span>
                          </span>
                        </div>
                        <p className="text-[10px] text-emerald-700 pt-0.5">
                          Tip: choose <span className="font-semibold">Pay full amount</span> below to use this discount. The 25% deposit option is charged on the original price.
                        </p>
                      </div>
                    )}
                  </div>
                )}

                <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                  To confirm your order you can either pay the{' '}
                  <span className="font-semibold text-slate-900">25% deposit</span> now (
                  {formatCurrency(advanceAmount)})
                  , with{' '}
                  <span className="font-semibold text-slate-900">
                    {formatCurrency(remainingAmount)} due after delivery
                  </span>
                  , or pay the{' '}
                  <span className="font-semibold text-slate-900">full amount</span> upfront (
                  {formatCurrency(fullPaymentAmount)}) with nothing further on delivery.
                </p>
                <p className="text-xs text-slate-500">
                  Choose one of the options below to pay securely via Razorpay.
                </p>

                {/* Close Scrollable Dynamic Body */}
              </div>

              {/* Fixed Footer Buttons */}
              <div className="flex flex-col gap-3 shrink-0">
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={async () => {
                      setBullsEyePayMode('deposit')
                      setShowDepositModal(false)
                      await handleRazorpayPayment(paidCheckoutPricingForMode('deposit'))
                    }}
                    className="flex-1 px-5 py-3 rounded-lg bg-linear-to-r from-[#01c2cc] via-[#3c8be9] to-[#7a2de7] text-white text-sm font-semibold shadow-lg shadow-sky-500/30 hover:shadow-xl hover:shadow-sky-500/40 hover:from-[#00b1ba] hover:via-[#336fdd] hover:to-[#6a22dd] transition-all"
                  >
                    Pay 25% deposit ({formatCurrency(advanceAmount)})
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      setBullsEyePayMode('full')
                      setShowDepositModal(false)
                      await handleRazorpayPayment(paidCheckoutPricingForMode('full'))
                    }}
                    className="flex-1 px-5 py-3 rounded-lg border-2 border-slate-800/15 bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 transition-colors"
                  >
                    Pay full amount ({formatCurrency(fullPaymentAmount)})
                    {appliedCoupon && (
                      <span className="block text-[10px] font-normal text-slate-300 mt-0.5 line-through">
                        {formatCurrency(ORIGINAL_PRICE)}
                      </span>
                    )}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    void saveBullsEyeUnfinishedLead('deposit_modal_closed')
                    setShowDepositModal(false)
                  }}
                  className="w-full px-5 py-2.5 rounded-lg border border-slate-200 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 hover:border-slate-300 transition-colors"
                >
                  Go Back
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Additional Information */}
        <div className="mt-8 text-center text-gray-600">
          <p className="text-sm">
            {isPaidCheckout
              ? 'Our team will contact you within 24 hours to confirm your order and discuss delivery details.'
              : 'Our team will contact you shortly using the details you provided.'}
          </p>
        </div>
      </div>
    </section>
  )
}

export default CheckoutPage 