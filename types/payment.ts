export type Currency = 'INR' | 'USD'

export type PaymentStatus = 'idle' | 'processing' | 'success' | 'failed' | 'timeout'

export type CardType = 'Visa' | 'Mastercard' | 'Amex' | 'Unknown'

export interface PaymentPayload {
  transactionId: string
  amount: number
  currency: Currency
}

export interface PaymentApiResponse {
  status: 'success' | 'failed' | 'timeout'
  reason?: string
}

export interface Transaction {
  id: string
  amount: number
  currency: Currency
  status: 'success' | 'failed' | 'timeout'
  attempts: number
  timestamp: number
  reason?: string
}

export interface PaymentFormState {
  name: string
  number: string
  expiry: string
  cvv: string
  amount: string
  currency: Currency
}

export interface FormErrors {
  name?: string
  number?: string
  expiry?: string
  cvv?: string
  amount?: string
}
