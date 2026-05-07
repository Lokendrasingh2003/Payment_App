'use client'

import { useState } from 'react'
import { useSelector } from 'react-redux'
import { RootState } from '../redux/store'
import { Transaction } from '../types/payment'
import TransactionDetails from './TransactionDetails'

export default function TransactionHistory() {
  const history = useSelector((state: RootState) => state.payment.history)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const selectedTransaction = history.find(transaction => transaction.id === selectedId) || history[0] || null

  return (
    <div className="space-y-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Transaction history</h2>
          <p className="mt-1 text-sm text-slate-500">Review every completed payment with details.</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">{history.length} records</span>
      </div>

      {history.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center text-slate-500">
          No transactions yet. Perform a payment to record your first transaction.
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-3">
            {history.map((transaction: Transaction) => (
              <button
                key={transaction.id}
                type="button"
                onClick={() => setSelectedId(transaction.id)}
                className={`w-full rounded-3xl border p-4 text-left transition ${
                  selectedId === transaction.id || (selectedId === null && history[0]?.id === transaction.id)
                    ? 'border-sky-500 bg-sky-50 shadow-sm'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-slate-900">{transaction.currency} {transaction.amount.toFixed(2)}</p>
                    <p className="text-sm text-slate-500">ID: {transaction.id.slice(0, 8)}…</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    transaction.status === 'success'
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-rose-100 text-rose-700'
                  }`}>
                    {transaction.status}
                  </span>
                </div>
              </button>
            ))}
          </div>

          <TransactionDetails transaction={selectedTransaction} />
        </div>
      )}
    </div>
  )
}
