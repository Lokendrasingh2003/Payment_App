'use client'

import { useEffect } from 'react'
import { Provider } from 'react-redux'
import { store } from './redux/store'
import { loadHistory } from './redux/paymentSlice'
import { Transaction } from './types/payment'

function getSavedHistory(): Transaction[] | undefined {
  if (typeof window === 'undefined') {
    return undefined
  }

  const saved = window.localStorage.getItem('paymentHistory')

  if (!saved) {
    return undefined
  }

  try {
    return JSON.parse(saved) as Transaction[]
  } catch {
    return undefined
  }
}

export default function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    store.dispatch(loadHistory(getSavedHistory()))
  }, [])

  return <Provider store={store}>{children}</Provider>
}
