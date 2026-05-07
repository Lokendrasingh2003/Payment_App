import type { PaymentStatus, Currency } from '../types/payment'

interface PaymentStatusProps {
  status: PaymentStatus
  error: string | null
  attempts: number
  maxAttempts: number
  currency: Currency
  amount: number | null
  onRetry: () => void
}

const statusLabels: Record<PaymentStatus, { title: string; description: string; accent: string }> = {
  idle: {
    title: 'Ready to pay',
    description: 'Fill in your card details and amount to continue.',
    accent: 'text-slate-600'
  },
  processing: {
    title: 'Processing payment...',
    description: 'Please wait while we securely process your transaction.',
    accent: 'text-sky-600'
  },
  success: {
    title: 'Payment Successful',
    description: 'Your payment completed successfully.',
    accent: 'text-emerald-600'
  },
  failed: {
    title: 'Payment Failed',
    description: 'Your payment could not be completed. You may retry.',
    accent: 'text-rose-600'
  },
  timeout: {
    title: 'Request Timed Out',
    description: 'The payment gateway did not respond in time. Please retry.',
    accent: 'text-orange-600'
  }
}

export default function PaymentStatus({
  status,
  error,
  attempts,
  maxAttempts,
  amount,
  currency,
  onRetry
}: PaymentStatusProps) {
  const meta = statusLabels[status]

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
      <div className="mb-4">
        <h2 className={`text-xl font-semibold ${meta.accent}`}>{meta.title}</h2>
        <p className="mt-2 text-sm text-slate-600">{meta.description}</p>
      </div>

      {status === 'processing' && (
        <div className="flex items-center gap-3 rounded-2xl bg-white p-4 text-slate-700 shadow-inner">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-sky-500" />
          <div>
            <p className="font-medium">Waiting for the gateway...</p>
            <p className="text-sm text-slate-500">This may take a few moments.</p>
          </div>
        </div>
      )}

      {(status === 'failed' || status === 'timeout') && (
        <div className="space-y-4">
          <p className="text-sm text-slate-700">{error || 'Something went wrong while processing your payment.'}</p>
          <div className="rounded-2xl bg-white p-4 text-sm text-slate-500 shadow-sm">
            <p>Attempt {attempts} of {maxAttempts}</p>
            {amount !== null && (
              <p>
                Total: <span className="font-semibold">{currency} {amount.toFixed(2)}</span>
              </p>
            )}
          </div>
          {attempts < maxAttempts ? (
            <button
              type="button"
              onClick={onRetry}
              className="inline-flex items-center justify-center rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Retry Payment
            </button>
          ) : (
            <p className="text-sm text-slate-500">Maximum retry attempts reached.</p>
          )}
        </div>
      )}
    </div>
  )
}
