import { configureStore } from '@reduxjs/toolkit'
import paymentReducer from './paymentSlice'

export const store = configureStore({
  reducer: {
    payment: paymentReducer
  }
})

if (typeof window !== 'undefined') {
  store.subscribe(() => {
    localStorage.setItem('paymentHistory', JSON.stringify(store.getState().payment.history))
  })
}

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
