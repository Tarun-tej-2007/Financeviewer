import React, { useMemo } from 'react'

export default function SummaryCards({ transactions }) {
  const stats = useMemo(() => {
    const income = transactions
      .filter((t) => t.type === 'income')
      .reduce((a, t) => a + t.amount, 0)
    const expense = transactions
      .filter((t) => t.type === 'expense')
      .reduce((a, t) => a + t.amount, 0)
    const balance = income - expense
    const rate = income > 0 ? Math.round((balance / income) * 100) : 0
    return { income, expense, balance, rate }
  }, [transactions])

  const cards = [
    {
      label: 'Total Balance',
      value: `$${stats.balance.toLocaleString()}`,
      change: '+2.4% this month',
      up: true,
      color: '#5DCAA5',
    },
    {
      label: 'Income',
      value: `$${stats.income.toLocaleString()}`,
      change: '+12% vs last month',
      up: true,
      color: '#4ade80',
    },
    {
      label: 'Expenses',
      value: `$${stats.expense.toLocaleString()}`,
      change: '-3.1% vs last month',
      up: false,
      color: '#f87171',
    },
    {
      label: 'Savings Rate',
      value: `${stats.rate}%`,
      change: 'Target: 30%',
      up: stats.rate >= 30,
      color: '#fbbf24',
    },
  ]

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 16,
        marginBottom: 32,
      }}
    >
      {cards.map((c) => (
        <div key={c.label} className="glass-card" style={{ padding: '20px 24px' }}>
          <div
            style={{
              fontSize: 12,
              color: 'rgba(255,255,255,0.45)',
              fontWeight: 500,
              textTransform: 'uppercase',
              letterSpacing: '0.8px',
              marginBottom: 10,
            }}
          >
            {c.label}
          </div>
          <div style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-0.5px', color: c.color }}>
            {c.value}
          </div>
          <div
            style={{
              fontSize: 12,
              marginTop: 6,
              color: c.up ? '#4ade80' : '#f87171',
            }}
          >
            {c.up ? '↑' : '↓'} {c.change}
          </div>
        </div>
      ))}
    </div>
  )
}
