import React, { useMemo } from 'react'

export default function Insights({ transactions }) {
  const insights = useMemo(() => {
    const expTx = transactions.filter((t) => t.type === 'expense')

    // Top category
    const cats = {}
    expTx.forEach((t) => {
      cats[t.category] = (cats[t.category] || 0) + t.amount
    })
    const topCat = Object.entries(cats).sort((a, b) => b[1] - a[1])[0] || ['—', 0]

    // Avg expense
    const avg = expTx.length
      ? Math.round(expTx.reduce((a, t) => a + t.amount, 0) / expTx.length)
      : 0

    // Monthly comparison (Apr vs Mar)
    const aprExp = transactions
      .filter((t) => t.date.startsWith('2026-04') && t.type === 'expense')
      .reduce((a, t) => a + t.amount, 0)
    const marExp = transactions
      .filter((t) => t.date.startsWith('2026-03') && t.type === 'expense')
      .reduce((a, t) => a + t.amount, 0)
    const diff = aprExp - marExp

    return { topCat, avg, diff }
  }, [transactions])

  const cards = [
    {
      icon: '🔥',
      title: 'Top Spending',
      value: insights.topCat[0],
      valueColor: '#fbbf24',
      desc: `$${insights.topCat[1].toLocaleString()} total — highest category this period`,
    },
    {
      icon: '📊',
      title: 'Monthly Comparison',
      value: `${insights.diff >= 0 ? '+' : '-'}$${Math.abs(insights.diff).toLocaleString()}`,
      valueColor: insights.diff > 0 ? '#f87171' : '#4ade80',
      desc: `April vs March expenses — ${insights.diff > 0 ? 'spending increased' : 'spending decreased'}`,
    },
    {
      icon: '💡',
      title: 'Avg Expense',
      value: `$${insights.avg.toLocaleString()}`,
      valueColor: '#5DCAA5',
      desc: 'Average per expense transaction across all records',
    },
  ]

  return (
    <>
      <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Insights</div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 16,
          marginBottom: 32,
        }}
      >
        {cards.map((c) => (
          <div key={c.title} className="glass-card" style={{ padding: '20px 22px' }}>
            <div style={{ fontSize: 20, marginBottom: 10 }}>{c.icon}</div>
            <div
              style={{
                fontSize: 12,
                color: 'rgba(255,255,255,0.45)',
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.7px',
                marginBottom: 6,
              }}
            >
              {c.title}
            </div>
            <div style={{ fontSize: 18, fontWeight: 600, marginBottom: 4, color: c.valueColor }}>
              {c.value}
            </div>
            <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', lineHeight: 1.5 }}>
              {c.desc}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
