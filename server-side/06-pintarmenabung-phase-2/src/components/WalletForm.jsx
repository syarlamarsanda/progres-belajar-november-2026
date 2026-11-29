import { useEffect, useState } from 'react'
import { useAuth } from '../auth'
import Field from './Field'
import Modal from './Modal'

export default function WalletForm({ onClose, onSaved }) {
  const { request } = useAuth()
  const [currencies, setCurrencies] = useState([])
  const [form, setForm] = useState({ name: '', currency_code: 'IDR' })
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    request('/currencies').then((res) => {
      if (res.ok) {
        setCurrencies(res.data.data.currencies)
      }
    })
  }, [])

  async function submit(e) {
    e.preventDefault()
    setSaving(true)
    setErrors({})

    const res = await request('/wallets', { method: 'POST', body: form })

    setSaving(false)

    if (res.ok) {
      onSaved()
      onClose()
    } else {
      setErrors(res.data.errors || {})
    }
  }

  return (
    <Modal title="Add Wallet" onClose={onClose}>
      <form onSubmit={submit}>
        <Field label="Wallet Name" error={errors.name}>
          <input
            autoFocus
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Savings"
          />
        </Field>
        <Field label="Currency" error={errors.currency_code}>
          <select value={form.currency_code} onChange={(e) => setForm({ ...form, currency_code: e.target.value })}>
            {currencies.map((currency) => (
              <option key={currency.id} value={currency.code}>
                {currency.code} - {currency.name}
              </option>
            ))}
          </select>
        </Field>
        <button type="submit" className="btn btn-primary btn-block" disabled={saving}>
          {saving ? 'Saving...' : 'Save'}
        </button>
      </form>
    </Modal>
  )
}
