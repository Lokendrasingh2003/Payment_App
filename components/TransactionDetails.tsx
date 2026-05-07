import { Transaction } from '../types/payment'

interface TransactionDetailsProps {
  transaction: Transaction | null
}

export default function TransactionDetails({ transaction }: TransactionDetailsProps) {
  if (!transaction) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-6 text-slate-500">
        <p className="font-medium">Select a transaction to inspect its details.</p>
      </div>
    )
  }

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">Transaction details</h3>
      <dl className="mt-4 space-y-3 text-sm text-slate-600">
        <div className="flex justify-between gap-4">
          <dt className="font-medium text-slate-700">Transaction ID</dt>
          <dd className="break-all">{transaction.id}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="font-medium text-slate-700">Status</dt>
          <dd className={transaction.status === 'success' ? 'text-emerald-600' : 'text-rose-600'}>{transaction.status}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="font-medium text-slate-700">Amount</dt>
          <dd>{transaction.currency} {transaction.amount.toFixed(2)}</dd>
        </div>
        {transaction.reason && (
          <div className="flex justify-between gap-4">
            <dt className="font-medium text-slate-700">Reason</dt>
            <dd>{transaction.reason}</dd>
          </div>
        )}
        <div className="flex justify-between gap-4">
          <dt className="font-medium text-slate-700">Attempts</dt>
          <dd>{transaction.attempts}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="font-medium text-slate-700">Date</dt>
          <dd>{new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(transaction.timestamp))}</dd>
        </div>
      </dl>
    </div>
  )
}
