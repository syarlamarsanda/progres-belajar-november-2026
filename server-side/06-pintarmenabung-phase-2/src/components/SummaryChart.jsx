import { ArcElement, Chart as ChartJS, Legend, Tooltip } from 'chart.js'
import { Doughnut } from 'react-chartjs-2'
import { formatMoney } from '../utils/format'

ChartJS.register(ArcElement, Tooltip, Legend)

const COLORS = {
  expense: ['#ef4444', '#f97316', '#f59e0b', '#ec4899', '#a855f7', '#e11d48', '#fb7185'],
  income: ['#10b981', '#06b6d4', '#3b82f6', '#84cc16', '#14b8a6', '#6366f1'],
}

export default function SummaryChart({ title, type, items, currency }) {
  const total = items.reduce((sum, item) => sum + item.amount, 0)

  return (
    <div className="chart-box">
      <h3>{title}</h3>
      <p className={`chart-total ${type}`}>{formatMoney(currency, total)}</p>
      {items.length > 0 ? (
        <div className="chart-canvas">
          <Doughnut
            data={{
              labels: items.map((item) => item.category.name),
              datasets: [
                {
                  data: items.map((item) => item.amount),
                  backgroundColor: items.map((_, index) => COLORS[type][index % COLORS[type].length]),
                  borderWidth: 2,
                },
              ],
            }}
            options={{
              plugins: {
                legend: { position: 'bottom' },
              },
            }}
          />
        </div>
      ) : (
        <p className="empty">No {type} this month.</p>
      )}
    </div>
  )
}
