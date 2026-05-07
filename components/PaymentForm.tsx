'use client'

import { FormEvent, useEffect, useMemo, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  addTransaction,
  paymentFailed,
  paymentSuccess,
  paymentTimeout,
  resetPaymentState,
  retryPayment,
  startPayment
} from '../redux/paymentSlice'
import { RootState, AppDispatch } from '../redux/store'
import { makePayment } from '../services/fakePaymentApi'
import CardPreview from './CardPreview'
import PaymentStatus from './PaymentStatus'
import {
  Currency,
  PaymentFormState
} from '../types/payment'
import {
  detectCardType,
  formatCardNumber,
  getCurrencySymbol,
  getFormErrors
} from '../utils/validators'

const initialForm: PaymentFormState = {
  name: '',
  number: '',
  expiry: '',
  cvv: '',
  amount: '',
  currency: 'INR'
}

const initialTouched: Record<keyof Omit<PaymentFormState, 'currency'>, boolean> = {
  name: false,
  number: false,
  expiry: false,
  cvv: false,
  amount: false
}

export default function PaymentForm() {
  const dispatch = useDispatch<AppDispatch>()
  const {
    status,
    attempts,
    maxAttempts,
    transactionId,
    error,
    currentTransactionAmount,
    currentCurrency
  } = useSelector((state: RootState) => state.payment)

  const [form, setForm] = useState<PaymentFormState>(initialForm)
  const [touched, setTouched] = useState(initialTouched)
  const statusHeadingRef = useRef<HTMLHeadingElement | null>(null)

  const cardType = useMemo(() => detectCardType(form.number), [form.number])
  const errors = useMemo(() => getFormErrors(form), [form])
  const isValid = Object.keys(errors).length === 0
  const amountValue = Number(form.amount.replace(/,/g, ''))
  const currentAmount = !Number.isNaN(amountValue) ? amountValue : null

  useEffect(() => {
    if (status !== 'idle') {
      statusHeadingRef.current?.focus()
    }
  }, [status])

  const handleFieldChange = (field: keyof PaymentFormState, value: string) => {
    setForm(prev => ({
      ...prev,
      [field]: field === 'number' ? formatCardNumber(value) : value
    }))
  }

  const handleFieldBlur = (field: keyof typeof touched) => {
    setTouched(prev => ({ ...prev, [field]: true }))
  }

  const resetForm = () => {
    setForm(initialForm)
    setTouched(initialTouched)
    dispatch(resetPaymentState())
  }

  const finalizeTransaction = (
    statusType: 'success' | 'failed' | 'timeout',
    attemptsCount: number,
    reason?: string
  ) => {
    if (!transactionId || currentTransactionAmount === null) {
      return
    }

    dispatch(
      addTransaction({
        id: transactionId,
        amount: currentTransactionAmount,
        currency: currentCurrency,
        status: statusType,
        attempts: attemptsCount,
        timestamp: Date.now(),
        reason
      })
    )
  }

  const processPayment = async (attemptsCount: number, id: string, amount: number, currency: Currency) => {
    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), 6000)
    const startTime = Date.now()

    try {
      const response = await makePayment({ transactionId: id, amount, currency }, controller.signal)
      const elapsed = Date.now() - startTime
      if (elapsed < 2000) {
        await new Promise(resolve => setTimeout(resolve, 2000 - elapsed))
      }

      if (response.status === 'success') {
        dispatch(paymentSuccess())
        finalizeTransaction('success', attemptsCount)
        setForm(initialForm)
        setTouched(initialTouched)
        return
      }

      dispatch(paymentFailed(response.reason ?? 'Payment failed'))

      if (attemptsCount >= maxAttempts) {
        finalizeTransaction('failed', attemptsCount, response.reason)
      }
    } catch (caughtError) {
      const isAbort = caughtError instanceof DOMException && caughtError.name === 'AbortError'
      const errorMessage = isAbort
        ? 'The request timed out after 6 seconds.'
        : 'Network error. Please check your connection.'

      dispatch(paymentTimeout())

      if (attemptsCount >= maxAttempts) {
        finalizeTransaction('timeout', attemptsCount, errorMessage)
      }
    } finally {
      window.clearTimeout(timeoutId)
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!isValid || status === 'processing') {
      setTouched({
        name: true,
        number: true,
        expiry: true,
        cvv: true,
        amount: true
      })
      return
    }

    const id = transactionId ?? crypto.randomUUID()
    const attemptCount = transactionId ? attempts + 1 : 1

    if (!transactionId) {
      dispatch(startPayment({ transactionId: id, amount: amountValue, currency: form.currency }))
    } else {
      dispatch(retryPayment())
    }

    await processPayment(attemptCount, id, amountValue, form.currency)
  }

  const handleRetry = async () => {
    if (!transactionId || status === 'processing' || attempts >= maxAttempts) {
      return
    }

    const id = transactionId
    const nextAttempt = attempts + 1
    dispatch(retryPayment())
    await processPayment(nextAttempt, id, amountValue, form.currency)
  }

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Secure gateway</p>
        <h2 ref={statusHeadingRef} tabIndex={-1} className="mt-3 text-3xl font-semibold text-slate-900">
          Payment details
        </h2>
        <p className="mt-2 text-sm text-slate-500">Fill all fields to continue. Errors appear inline as you type.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-4">
          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">Cardholder name</span>
            <input
              type="text"
              value={form.name}
              onChange={event => handleFieldChange('name', event.target.value)}
              onBlur={() => handleFieldBlur('name')}
              aria-describedby={errors.name ? 'name-error' : undefined}
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            />
            {touched.name && errors.name ? (
              <p id="name-error" className="text-sm text-rose-600">{errors.name}</p>
            ) : null}
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">Card number</span>
            <input
              type="text"
              inputMode="numeric"
              value={form.number}
              onChange={event => handleFieldChange('number', event.target.value)}
              onBlur={() => handleFieldBlur('number')}
              aria-describedby={errors.number ? 'number-error' : undefined}
              maxLength={19}
              placeholder="4242 4242 4242 4242"
              className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            />
            <div className="mt-2 flex items-center justify-between text-sm text-slate-500">
              <span>{cardType}</span>
              <span className="text-slate-400">Auto-formats as you type</span>
            </div>
            {touched.number && errors.number ? (
              <p id="number-error" className="text-sm text-rose-600">{errors.number}</p>
            ) : null}
          </label>

          <div className="grid gap-4 md:grid-cols-3">
            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700">Expiry date</span>
              <input
                type="text"
                value={form.expiry}
                onChange={event => handleFieldChange('expiry', event.target.value)}
                onBlur={() => handleFieldBlur('expiry')}
                aria-describedby={errors.expiry ? 'expiry-error' : undefined}
                maxLength={5}
                placeholder="MM/YY"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              />
              {touched.expiry && errors.expiry ? (
                <p id="expiry-error" className="text-sm text-rose-600">{errors.expiry}</p>
              ) : null}
            </label>

            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700">CVV</span>
              <input
                type="password"
                value={form.cvv}
                onChange={event => handleFieldChange('cvv', event.target.value)}
                onBlur={() => handleFieldBlur('cvv')}
                aria-describedby={errors.cvv ? 'cvv-error' : undefined}
                maxLength={cardType === 'Amex' ? 4 : 3}
                placeholder={cardType === 'Amex' ? '1234' : '123'}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              />
              {touched.cvv && errors.cvv ? (
                <p id="cvv-error" className="text-sm text-rose-600">{errors.cvv}</p>
              ) : null}
            </label>

            <label className="space-y-2">
              <span className="text-sm font-medium text-slate-700">Currency</span>
              <select
                value={form.currency}
                onChange={event => handleFieldChange('currency', event.target.value)}
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              >
                <option value="INR">INR</option>
                <option value="USD">USD</option>
              </select>
            </label>
          </div>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-700">Amount</span>
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
                {getCurrencySymbol(form.currency)}
              </span>
              <input
                type="text"
                value={form.amount}
                onChange={event => handleFieldChange('amount', event.target.value)}
                onBlur={() => handleFieldBlur('amount')}
                aria-describedby={errors.amount ? 'amount-error' : undefined}
                placeholder="100.00"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-12 py-3 text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
              />
            </div>
            {touched.amount && errors.amount ? (
              <p id="amount-error" className="text-sm text-rose-600">{errors.amount}</p>
            ) : null}
          </label>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            disabled={!isValid || status === 'processing'}
            className="inline-flex justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {status === 'processing' ? 'Processing...' : 'Pay now'}
          </button>

          <span className="text-sm text-slate-500">
            {transactionId ? `Attempt ${attempts} of ${maxAttempts}` : 'Ready to process'}
          </span>
        </div>
      </form>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_0.95fr]">
        <div>
          <CardPreview
            number={form.number}
            name={form.name}
            expiry={form.expiry}
            type={cardType}
            currency={form.currency}
          />
        </div>

        <div className="space-y-4">
          <PaymentStatus
            status={status}
            error={error}
            attempts={attempts}
            maxAttempts={maxAttempts}
            amount={currentAmount}
            currency={form.currency}
            onRetry={handleRetry}
          />

          {(status === 'success' || (status !== 'processing' && attempts >= maxAttempts && (status === 'failed' || status === 'timeout'))) && (
            <button
              type="button"
              onClick={resetForm}
              className="w-full rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm ring-1 ring-slate-200 transition hover:bg-slate-50"
            >
              Start new payment
            </button>
          )}
        </div>
      </div>

      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {status === 'success' && 'Payment completed successfully.'}
        {status === 'failed' && 'Payment failed. Retry is available until the maximum attempts are used.'}
        {status === 'timeout' && 'Payment timed out. Retry is available until the maximum attempts are used.'}
      </div>
    </div>
  )
}
