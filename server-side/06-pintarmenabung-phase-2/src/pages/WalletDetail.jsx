import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../auth'
import SummaryChart from '../components/SummaryChart'
import TransactionForm from '../components/TransactionForm'
import TransactionList from '../components/TransactionList'
import TransferForm from '../components/TransferForm'
import WalletForm from '../components/WalletForm'
import { MONTHS, formatMoney } from '../utils/format'
import useShortcuts from '../utils/useShortcuts'
import useTitle from '../utils/useTitle'

const YEARS = Array.from({ length: 16 }, (_, index) => 2015 + index)

export default function WalletDetail() {
  useTitle('Wallet Detail')

  const { walletId } = useParams()
  const { request } = useAuth()
  const navigate = useNavigate()
  const now = new Date()

  const [wallet, setWallet] = useState(null)
  const [wallets, setWallets] = useState([])
  const [error, setError] = useState('')
  const [month, setMonth] = useState(now.getMonth() + 1)
  const [year, setYear] = useState(Math.min(Math.max(now.getFullYear(), 2015), 2030))
  const [transactions, setTransactions] = useState([])
  const [summary, setSummary] = useState({ expense: [], income: [] })
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState('')
  const [form, setForm] = useState(null)

  async function loadWallet() {
    const [walletRes, walletsRes] = await Promise.all([request(`/wallets/${walletId}`), request('/wallets')])

    if (walletRes.ok) {
      setWallet(walletRes.data.data)
      setName(walletRes.data.data.name)
      setError('')
    } else {
      setError(walletRes.data.message || 'Something went wrong')
    }

    if (walletsRes.ok) {
      setWallets(walletsRes.data.data.wallets)
    }
  }

  async function loadTransactions() {
    const query = `wallet_id=${walletId}&month=${month}&year=${year}`

    const [transactionRes, expenseRes, incomeRes] = await Promise.all([
      request(`/transactions?per_page=1000&${query}`),
      request(`/reports/summary-by-category/expense?${query}`),
      request(`/reports/summary-by-category/income?${query}`),
    ])

    if (transactionRes.ok) {
      setTransactions(transactionRes.data.data)
    }

    setSummary({
      expense: expenseRes.ok ? expenseRes.data.data.summary : [],
      income: incomeRes.ok ? incomeRes.data.data.summary : [],
    })
  }

  function reload() {
    loadWallet()
    loadTransactions()
  }

  useEffect(() => {
    loadWallet()
  }, [walletId])

  useEffect(() => {
    loadTransactions()
  }, [walletId, month, year])

  useShortcuts({
    wallet: () => setForm('wallet'),
    transaction: () => setForm('transaction'),
    transfer: () => wallets.length > 1 && setForm('transfer'),
    escape: () => setForm(null),
  })

  async function handleNameKey(e) {
    if (e.key === 'Escape') {
      setName(wallet.name)
      setEditing(false)
      return
    }

    if (e.key !== 'Enter') {
      return
    }

    if (name.trim() === '') {
      if (window.confirm(`Are you sure you want to delete wallet "${wallet.name}"?`)) {
        const res = await request(`/wallets/${walletId}`, { method: 'DELETE' })

        if (res.ok) {
          navigate('/')
        }
      } else {
        setName(wallet.name)
        setEditing(false)
      }

      return
    }

    const res = await request(`/wallets/${walletId}`, { method: 'PUT', body: { name } })

    if (res.ok) {
      setWallet({ ...wallet, name: res.data.data.name })
      setEditing(false)
    }
  }

  if (error) {
    return (
      <div className="card">
        <p className="empty">{error}</p>
        <Link to="/" className="btn btn-outline">Back to Overview</Link>
      </div>
    )
  }

  if (!wallet) {
    return <p className="empty">Loading...</p>
  }

  return (
    <>
      <Link to="/" className="back-link">← Back to Overview</Link>

      <section className="card wallet-hero">
        <div>
          {editing ? (
            <input
              className="name-input"
              autoFocus
              value={name}
              onChange={(e) => setName(e.target.value)}
              onKeyDown={handleNameKey}
              onBlur={() => {
                setName(wallet.name)
                setEditing(false)
              }}
            />
          ) : (
            <h1 className="wallet-title" onClick={() => setEditing(true)} title="Click to rename">
              {wallet.name}
            </h1>
          )}
          <p className="muted">Current balance</p>
          <p className={`balance ${wallet.balance < 0 ? 'expense' : ''}`}>
            {formatMoney(wallet.currency_code, wallet.balance)}
          </p>
        </div>
        <div className="hero-actions">
          <button type="button" className="btn btn-primary" onClick={() => setForm('transaction')} title="Alt + N">
            Add Transaction
          </button>
          <button type="button" className="btn btn-outline" onClick={() => setForm('transfer')} title="Alt + T">
            Transfer Money
          </button>
        </div>
      </section>

      <div className="filter-bar">
        <select value={month} onChange={(e) => setMonth(Number(e.target.value))}>
          {MONTHS.map((label, index) => (
            <option key={label} value={index + 1}>{label}</option>
          ))}
        </select>
        <select value={year} onChange={(e) => setYear(Number(e.target.value))}>
          {YEARS.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="detail-grid">
        <section className="card">
          <div className="section-head">
            <h2>Transactions</h2>
          </div>
          <TransactionList transactions={transactions} onDeleted={reload} />
        </section>

        <section className="card">
          <div className="section-head">
            <h2>Summary</h2>
          </div>
          <div className="chart-grid">
            <SummaryChart title="Expense" type="expense" items={summary.expense} currency={wallet.currency_code} />
            <SummaryChart title="Income" type="income" items={summary.income} currency={wallet.currency_code} />
          </div>
        </section>
      </div>

      {form === 'wallet' && <WalletForm onClose={() => setForm(null)} onSaved={reload} />}
      {form === 'transaction' && (
        <TransactionForm wallets={wallets} walletId={wallet.id} onClose={() => setForm(null)} onSaved={reload} />
      )}
      {form === 'transfer' && (
        <TransferForm wallets={wallets} walletId={wallet.id} onClose={() => setForm(null)} onSaved={reload} />
      )}
    </>
  )
}
