import { useEffect, useState } from 'react'
import { useAuth } from '../auth'
import { today } from '../utils/format'
import Field from './Field'
import Modal from './Modal'

export default function TransactionForm({ wallets, walletId, onClose, onSaved }) {
  const { request } = useAuth()
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState({
    wallet_id: walletId || wallets[0]?.id || '',
    category_id: '',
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
    setSaving(true)
    setErrors({})

    const res = await request('/transactions', {
      method: 'POST',
      body: {
        ...form,
        wallet_id: Number(form.wallet_id) || null,
        category_id: Number(form.category_id) || null,
        amount: form.amount === '' ? null : Number(form.amount),
        note: form.note || null,
      },
    })

    setSaving(false)

    if (res.ok) {
      onSaved()
      onClose()
    } else {
      setErrors(res.data.errors || {})
    }
  }

  const income = categories.filter((category) => category.type === 'INCOME')
  const expense = categories.filter((category) => category.type === 'EXPENSE')

  return (
    <Modal title="Add Transaction" onClose={onClose}>
      <form onSubmit={submit}>
        <Field label="Wallet" error={errors.wallet_id}>
          <select value={form.wallet_id} onChange={(e) => change('wallet_id', e.target.value)}>
            {wallets.map((wallet) => (
              <option key={wallet.id} value={wallet.id}>
                {wallet.name} ({wallet.currency_code})
              </option>
            ))}
          </select>
        </Field>
        <Field label="Category" error={errors.category_id}>
          <select value={form.category_id} onChange={(e) => change('category_id', e.target.value)}>
            <option value="">Select category</option>
            <optgroup label="Expense">
              {expense.map((category) => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </optgroup>
            <optgroup label="Income">
              {income.map((category) => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </optgroup>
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
          {saving ? 'Saving...' : 'Save'}
        </button>
      </form>
    </Modal>
  )
}
