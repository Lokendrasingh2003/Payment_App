import { CardType, Currency } from '../types/payment'
import { getCurrencySymbol } from '../utils/validators'

interface CardPreviewProps {
  number: string
  name: string
  expiry: string
  type: CardType
  currency: Currency
}

export default function CardPreview({ number, name, expiry, type, currency }: CardPreviewProps) {
  const formattedNumber = number || 'XXXX XXXX XXXX XXXX'
  const formattedName = name || 'CARDHOLDER'
  const formattedExpiry = expiry || 'MM/YY'
  const symbol = getCurrencySymbol(currency)

  return (
    <div className="rounded-[2rem] bg-gradient-to-r from-slate-900 via-slate-800 to-sky-700 p-6 text-white shadow-xl ring-1 ring-slate-200/10">
      <div className="flex items-center justify-between text-sm uppercase tracking-[0.3em] opacity-80">
        <span>{type}</span>
        <span>{symbol}</span>
      </div>

      <div className="mt-10 text-xl tracking-[0.24em]">{formattedNumber}</div>

      <div className="mt-8 flex items-center justify-between text-sm uppercase tracking-[0.18em] opacity-80">
        <div>
          <p className="text-[11px] uppercase tracking-[0.4em] text-slate-300">Cardholder</p>
          <p className="mt-1 text-base font-semibold">{formattedName}</p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.4em] text-slate-300">Expiry</p>
          <p className="mt-1 text-base font-semibold">{formattedExpiry}</p>
        </div>
      </div>
    </div>
  )
}
