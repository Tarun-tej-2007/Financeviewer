import React, { useMemo } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js'
import { Line, Bar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const CHART_COLORS = ['#5DCAA5', '#fbbf24', '#f87171', '#a78bfa', '#60a5fa', '#fb923c']

const baseOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
}

const tickStyle = {
  color: 'rgba(255,255,255,0.4)',
  font: { family: 'General Sans', size: 11 },
}

const gridStyle = { color: 'rgba(255,255,255,0.06)' }

export default function Charts({ transactions }) {
  const lineData = useMemo(() => {
    const months = ['Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr']
    const income = transactions
      .filter((t) => t.type === 'income')
      .reduce((a, t) => a + t.amount, 0)
    const expense = transactions
      .filter((t) => t.type === 'expense')
      .reduce((a, t) => a + t.amount, 0)
    const balance = income - expense
    const balances = [14200, 15800, 13900, 17200, 16100, balance]
    return {
      labels: months,
      datasets: [
        {
          label: 'Balance',
          data: balances,
          borderColor: '#5DCAA5',
          backgroundColor: 'rgba(93,202,165,0.10)',
          borderWidth: 2,
          tension: 0.4,
          fill: true,
          pointRadius: 4,
          pointBackgroundColor: '#5DCAA5',
        },
      ],
    }
  }, [transactions])

  const barData = useMemo(() => {
    const cats = {}
    transactions
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        cats[t.category] = (cats[t.category] || 0) + t.amount
      })
    const sorted = Object.entries(cats)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
    return {
      labels: sorted.map((e) => e[0]),
      datasets: [
        {
          data: sorted.map((e) => e[1]),
          backgroundColor: CHART_COLORS.map((c) => c + 'B3'),
          borderRadius: 6,
          borderSkipped: false,
        },
      ],
    }
  }, [transactions])

  const lineOptions = {
    ...baseOptions,
    scales: {
      x: { ticks: tickStyle, grid: gridStyle },
      y: {
        ticks: {
          ...tickStyle,
          callback: (v) => '$' + v.toLocaleString(),
        },
        grid: gridStyle,
      },
    },
  }

  const barOptions = {
    ...baseOptions,
    scales: {
      x: {
        ticks: { ...tickStyle, font: { family: 'General Sans', size: 10 } },
        grid: { display: false },
      },
      y: {
        ticks: {
          ...tickStyle,
          font: { family: 'General Sans', size: 10 },
          callback: (v) => '$' + v,
        },
        grid: gridStyle,
      },
    },
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '1.4fr 1fr',
        gap: 16,
        marginBottom: 32,
      }}
    >
      {/* Line Chart */}
      <div className="glass-card" style={{ padding: 24 }}>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Balance Trend</div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginBottom: 20 }}>
          Last 6 months
        </div>
        <div style={{ position: 'relative', height: 200 }}>
          <Line data={lineData} options={lineOptions} />
        </div>
      </div>

      {/* Bar Chart */}
      <div className="glass-card" style={{ padding: 24 }}>
        <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Spending by Category</div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', marginBottom: 20 }}>
          Expense breakdown
        </div>
        <div style={{ position: 'relative', height: 200 }}>
          <Bar data={barData} options={barOptions} />
        </div>
      </div>
    </div>
  )
}
