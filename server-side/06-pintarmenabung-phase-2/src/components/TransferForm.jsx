import { useEffect, useState } from 'react'
import { useAuth } from '../auth'
import { today } from '../utils/format'
import Field from './Field'
import Modal from './Modal'

export default function TransferForm({ wallets, walletId, onClose, onSaved }) {
  const { request } = useAuth()
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({
    from_wallet_id: String(walletId || wallets[0]?.id || ''),
    to_wallet_id: '',
    amount: '',
    date: today(),
    note: '',
  })
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    request('/categories').then((res) => {
      if (res.ok) {
        setCategories(res.data.data.categories)
      }
    })
  }, [])

  function change(key, value) {
    setForm({ ...form, [key]: value })
  }

  async function submit(e) {
    e.preventDefault()

    if (!form.to_wallet_id) {
      setErrors({ to_wallet_id: ['Please select the destination wallet.'] })
      return
    }

    const outgoing = categories.find((category) => category.name === 'Outgoing Transfer')
    const incoming = categories.find((category) => category.name === 'Incoming Transfer')
    const from = wallets.find((wallet) => String(wallet.id) === form.from_wallet_id)
    const to = wallets.find((wallet) => String(wallet.id) === form.to_wallet_id)

    setSaving(true)
    setErrors({})

    const base = {
      amount: form.amount === '' ? null : Number(form.amount),
      date: form.date,
    }

    const out = await request('/transactions', {
      method: 'POST',
      body: {
        ...base,
        wallet_id: Number(form.from_wallet_id),
        category_id: outgoing?.id,
        note: form.note || `Transfer to ${to.name}`,
      },
    })

    if (!out.ok) {
      const errs = out.data.errors || {}
      setErrors({ ...errs, from_wallet_id: errs.wallet_id })
      setSaving(false)
      return
    }

    const inc = await request('/transactions', {
      method: 'POST',
      body: {
        ...base,
        wallet_id: Number(form.to_wallet_id),
        category_id: incoming?.id,
        note: form.note || `Transfer from ${from.name}`,
      },
    })

    if (!inc.ok) {
      await request(`/transactions/${out.data.data.id}`, { method: 'DELETE' })
      const errs = inc.data.errors || {}
      setErrors({ ...errs, to_wallet_id: errs.wallet_id })
      setSaving(false)
      return
    }

    setSaving(false)
    onSaved()
    onClose()
  }

  return (
    <Modal title="Transfer Money" onClose={onClose}>
      <form onSubmit={submit}>
        <Field label="From Wallet" error={errors.from_wallet_id}>
          <select value={form.from_wallet_id} onChange={(e) => change('from_wallet_id', e.target.value)}>
            {wallets.map((wallet) => (
              <option key={wallet.id} value={wallet.id}>
                {wallet.name} ({wallet.currency_code})
              </option>
            ))}
          </select>
        </Field>
        <Field label="To Wallet" error={errors.to_wallet_id}>
          <select value={form.to_wallet_id} onChange={(e) => change('to_wallet_id', e.target.value)}>
            <option value="">Select wallet</option>
            {wallets
              .filter((wallet) => String(wallet.id) !== form.from_wallet_id)
              .map((wallet) => (
                <option key={wallet.id} value={wallet.id}>
                  {wallet.name} ({wallet.currency_code})
                </option>
              ))}
          </select>
        </Field>
        <Field label="Amount" error={errors.amount}>
          <input type="number" min="1" value={form.amount} onChange={(e) => change('amount', e.target.value)} />
        </Field>
        <Field label="Date" error={errors.date}>
          <input type="date" value={form.date} onChange={(e) => change('date', e.target.value)} />
        </Field>
        <Field label="Note (optional)" error={errors.note}>
          <input value={form.note} onChange={(e) => change('note', e.target.value)} />
        </Field>
        <button type="submit" className="btn btn-primary btn-block" disabled={saving}>
          {saving ? 'Transferring...' : 'Transfer'}
        </button>
      </form>
    </Modal>
  )
}
