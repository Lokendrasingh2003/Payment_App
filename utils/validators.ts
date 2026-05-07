import {
  CardType,
  Currency,
  FormErrors,
  PaymentFormState
} from '../types/payment'

export const formatCardNumber = (value: string) =>
  value.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim()

export const detectCardType = (num: string): CardType => {
  const digits = num.replace(/\D/g, '')

  if (/^4/.test(digits)) return 'Visa'
  if (/^5[1-5]/.test(digits)) return 'Mastercard'
  if (/^3[47]/.test(digits)) return 'Amex'

  return 'Unknown'
}

export const getCurrencySymbol = (currency: Currency) =>
  currency === 'INR' ? '₹' : '$'

export const validateName = (value: string) => value.trim().length >= 2

export const validateCardNumber = (value: string, cardType: CardType) => {
  const digits = value.replace(/\D/g, '')

  if (!digits) return false
  if (cardType === 'Amex') return digits.length === 15

  return digits.length === 16
}

export const validateExpiry = (value: string) => {
  const [monthPart, yearPart] = value.split('/')
  if (!monthPart || !yearPart) return false

  const month = Number(monthPart)
  const year = Number(yearPart)

  if (!Number.isInteger(month) || !Number.isInteger(year)) return false
  if (month < 1 || month > 12) return false

  const normalizedYear = year < 100 ? 2000 + year : year
  const expiryDate = new Date(normalizedYear, month - 1, 1)
  const now = new Date()

  return expiryDate >= new Date(now.getFullYear(), now.getMonth(), 1)
}

export const validateCVV = (value: string, cardType: CardType) => {
  const digits = value.replace(/\D/g, '')
  if (cardType === 'Amex') {
    return digits.length === 4
  }

  return digits.length === 3
}

export const validateAmount = (value: string) => {
  const amount = Number(value.replace(/,/g, ''))
  return !Number.isNaN(amount) && amount > 0
}

export const getFormErrors = (form: PaymentFormState): FormErrors => {
  const errors: FormErrors = {}
  const cardType = detectCardType(form.number)

  if (!validateName(form.name)) {
    errors.name = 'Enter a valid cardholder name.'
  }

  if (!validateCardNumber(form.number, cardType)) {
    errors.number = 'Enter a valid card number.'
  }

  if (!validateExpiry(form.expiry)) {
    errors.expiry = 'Enter a valid expiry date in MM/YY.'
  }

  if (!validateCVV(form.cvv, cardType)) {
    errors.cvv = cardType === 'Amex' ? 'AMEX CVV must be 4 digits.' : 'CVV must be 3 digits.'
  }

  if (!validateAmount(form.amount)) {
    errors.amount = 'Enter a valid amount greater than zero.'
  }

  return errors
}
