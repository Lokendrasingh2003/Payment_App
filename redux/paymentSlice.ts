import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Currency, PaymentStatus, Transaction } from '../types/payment'

interface PaymentState {
  status: PaymentStatus
  transactionId: string | null
  attempts: number
  maxAttempts: number
  currentTransactionAmount: number | null
  currentCurrency: Currency
  history: Transaction[]
  error: string | null
}

const initialState: PaymentState = {
  status: 'idle',
  transactionId: null,
  attempts: 0,
  maxAttempts: 3,
  currentTransactionAmount: null,
  currentCurrency: 'INR',
  history: [],
  error: null
}

const paymentSlice = createSlice({
  name: 'payment',
  initialState,
  reducers: {
    startPayment: (
      state,
      action: PayloadAction<{ transactionId: string; amount: number; currency: Currency }>
    ) => {
      state.status = 'processing'
      state.transactionId = action.payload.transactionId
      state.attempts = 1
      state.currentTransactionAmount = action.payload.amount
      state.currentCurrency = action.payload.currency
      state.error = null
    },
    retryPayment: (state) => {
      if (state.transactionId && state.attempts < state.maxAttempts) {
        state.attempts += 1
        state.status = 'processing'
        state.error = null
      }
    },
    paymentSuccess: (state) => {
      state.status = 'success'
    },
    paymentFailed: (state, action: PayloadAction<string>) => {
      state.status = 'failed'
      state.error = action.payload
    },
    paymentTimeout: (state) => {
      state.status = 'timeout'
      state.error = 'Request timed out'
    },
    addTransaction: (state, action: PayloadAction<Transaction>) => {
      state.history.unshift(action.payload)
    },
    loadHistory: (state, action: PayloadAction<Transaction[] | undefined>) => {
      if (action.payload) {
        state.history = action.payload
      }
    },
    resetPaymentState: (state) => {
      state.status = 'idle'
      state.transactionId = null
      state.attempts = 0
      state.currentTransactionAmount = null
      state.currentCurrency = 'INR'
      state.error = null
    }
  }
})

export const {
  startPayment,
  retryPayment,
  paymentSuccess,
  paymentFailed,
  paymentTimeout,
  addTransaction,
  loadHistory,
  resetPaymentState
} = paymentSlice.actions

export default paymentSlice.reducer
