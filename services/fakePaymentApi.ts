import { PaymentApiResponse, PaymentPayload } from '../types/payment'

export const makePayment = async (
  payload: PaymentPayload,
  signal: AbortSignal
): Promise<PaymentApiResponse> => {
  const response = await fetch('/api/pay', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload),
    signal
  })

  if (!response.ok) {
    throw new Error('Unable to process payment. Please try again.')
  }

  return response.json() as Promise<PaymentApiResponse>
}
