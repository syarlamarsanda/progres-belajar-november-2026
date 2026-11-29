import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../auth'
import TransactionForm from '../components/TransactionForm'
import TransactionList from '../components/TransactionList'
import TransferForm from '../components/TransferForm'
import WalletForm from '../components/WalletForm'
import { formatMoney } from '../utils/format'
import useShortcuts from '../utils/useShortcuts'
import useTitle from '../utils/useTitle'

export default function Overview() {
  useTitle('Overview')

  const { request } = useAuth()
  const [wallets, setWallets] = useState([])
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(null)

  async function load() {
    const [walletRes, transactionRes] = await Promise.all([
      request('/wallets'),
      request('/transactions?per_page=25'),
    ])

    if (walletRes.ok) {
      setWallets(walletRes.data.data.wallets)
    }

    if (transactionRes.ok) {
      setTransactions(transactionRes.data.data)
    }

    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  function openTransaction() {
    setForm(wallets.length > 0 ? 'transaction' : 'wallet')
  }

  useShortcuts({
    wallet: () => setForm('wallet'),
    transaction: openTransaction,
    transfer: () => wallets.length > 1 && setForm('transfer'),
    escape: () => setForm(null),
  })

  if (loading) {
    return <p className="empty">Loading...</p>
  }

  return (
    <>
      <div className="page-head">
        <h1>Overview</h1>
      </div>

      <section className="card">
        <div className="section-head">
          <h2>Balance</h2>
        </div>
        <div className="wallet-grid">
          {wallets.map((wallet) => (
            <Link key={wallet.id} to={`/wallets/${wallet.id}`} className="wallet-card">
              <span className="wallet-name">{wallet.name}</span>
              <strong className={wallet.balance < 0 ? 'expense' : ''}>
                {formatMoney(wallet.currency_code, wallet.balance)}
              </strong>
            </Link>
          ))}
          {wallets.length === 0 && <p className="empty">You don&apos;t have any wallet yet.</p>}
        </div>
        <button type="button" className="btn-add" onClick={() => setForm('wallet')} title="Add Wallet (Alt + W)">
          +
        </button>
      </section>

      <section className="card">
        <div className="section-head">
          <h2>Recent Transactions</h2>
          <button type="button" className="btn btn-primary" onClick={openTransaction} title="Alt + N">
            Add Transaction
          </button>
        </div>
        <TransactionList transactions={transactions} onDeleted={load} />
      </section>

      {form === 'wallet' && <WalletForm onClose={() => setForm(null)} onSaved={load} />}
      {form === 'transaction' && (
        <TransactionForm wallets={wallets} onClose={() => setForm(null)} onSaved={load} />
      )}
      {form === 'transfer' && <TransferForm wallets={wallets} onClose={() => setForm(null)} onSaved={load} />}
    </>
  )
}
