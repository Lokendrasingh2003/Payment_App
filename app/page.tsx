import PaymentForm from '../components/PaymentForm'
import TransactionHistory from '../components/TransactionHistory'

export default function Page() {
  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl space-y-8">
        <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-sky-600">Payment Gateway</p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-900">Secure payment flow with retry and history</h1>
            </div>
            <div className="rounded-3xl bg-slate-50 px-4 py-3 text-sm text-slate-600 shadow-inner">
              Built with Next.js, Redux Toolkit, and real-time validation.
            </div>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
          <PaymentForm />
          <TransactionHistory />
        </section>
      </div>
    </main>
  )
}
