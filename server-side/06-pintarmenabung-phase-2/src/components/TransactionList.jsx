import { useAuth } from '../auth'
import { formatDate, formatMoney } from '../utils/format'
import { categoryIcon } from '../utils/icons'

export default function TransactionList({ transactions, onDeleted }) {
  const { request } = useAuth()

  async function remove(transaction) {
    if (!window.confirm(`Delete transaction "${transaction.category.name}"?`)) {
      return
    }

    const res = await request(`/transactions/${transaction.id}`, { method: 'DELETE' })

    if (res.ok) {
      onDeleted()
    }
  }

  if (transactions.length === 0) {
    return <p className="empty">No transactions found.</p>
  }

  return (
    <ul className="tx-list">
      {transactions.map((transaction, index) => {
        const showDate = index === 0 || transactions[index - 1].date !== transaction.date
        const type = transaction.category.type === 'INCOME' ? 'income' : 'expense'

        return (
          <li key={transaction.id}>
            {showDate && <div className="tx-date">{formatDate(transaction.date)}</div>}
            <div className="tx-item" onDoubleClick={() => remove(transaction)} title="Double-click to delete">
              <span className={`tx-icon ${type}`}>{categoryIcon(transaction.category.icon)}</span>
              <div className="tx-info">
                <strong>{transaction.category.name}</strong>
                <span className="tx-wallet">{transaction.wallet.name}</span>
                {transaction.note && <span className="tx-note">{transaction.note}</span>}
              </div>
              <span className={`tx-amount ${type}`}>
                {type === 'income' ? '+' : '-'}
                {formatMoney(transaction.wallet.currency_code, transaction.amount)}
              </span>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
