import React, { useState, useEffect, useCallback } from 'react'
import Navbar from './components/Navbar'
import SummaryCards from './components/SummaryCards'
import Charts from './components/Charts'
import Insights from './components/Insights'
import Transactions from './components/Transactions'
import VideoBackground from './components/VideoBackground'
import { DEFAULT_TRANSACTIONS } from './data'

function loadState() {
  try {
    const txRaw = localStorage.getItem('fin_tx')
    const role = localStorage.getItem('fin_role') || 'viewer'
    const transactions = txRaw ? JSON.parse(txRaw) : DEFAULT_TRANSACTIONS
    return { transactions, role }
  } catch {
    return { transactions: DEFAULT_TRANSACTIONS, role: 'viewer' }
  }
}

export default function App() {
  const initial = loadState()
  const [transactions, setTransactions] = useState(initial.transactions)
  const [role, setRoleState] = useState(initial.role)

  useEffect(() => {
    localStorage.setItem('fin_tx', JSON.stringify(transactions))
  }, [transactions])

  useEffect(() => {
    localStorage.setItem('fin_role', role)
  }, [role])

  const setRole = (r) => setRoleState(r)

  const handleAdd = useCallback(({ note, amount, category, type }) => {
    const newTx = {
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      note,
      amount,
      category,
      type,
    }
    setTransactions((prev) => [newTx, ...prev])
  }, [])

  const handleDelete = useCallback((id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const isAdmin = role === 'admin'

  return (
    <div style={{ minHeight: '100vh', background: '#000' }}>
      {/* HLS Video Background */}
      <VideoBackground overlayOpacity={0.72} />

      {/* All content above the video */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        <Navbar />
       

        {/* Dashboard Section */}
        <section
          style={{
            padding: '60px 120px 80px',
            borderTop: '0.5px solid rgba(255,255,255,0.08)',
          }}
        >
          {/* Section Header */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 32,
              flexWrap: 'wrap',
              gap: 16,
            }}
          >
            <div>
              <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.3px' }}>
                Finance Dashboard
              </div>
              <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.45)', marginTop: 4 }}>
                Real-time overview · April 2026
              </div>
            </div>

            {/* Role Switcher */}
            <div
              style={{
                display: 'flex',
                gap: 4,
                background: 'rgba(255,255,255,0.06)',
                border: '0.5px solid rgba(255,255,255,0.12)',
                borderRadius: 9999,
                padding: 4,
              }}
            >
              {['viewer', 'admin'].map((r) => (
                <button
                  key={r}
                  onClick={() => setRole(r)}
                  style={{
                    padding: '6px 18px',
                    borderRadius: 9999,
                    fontSize: 12,
                    fontWeight: 500,
                    fontFamily: 'General Sans, sans-serif',
                    background: role === r ? 'rgba(255,255,255,0.12)' : 'transparent',
                    color: role === r ? '#fff' : 'rgba(255,255,255,0.5)',
                    border: 'none',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    textTransform: 'capitalize',
                  }}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <SummaryCards transactions={transactions} />
          <Charts transactions={transactions} />
          <Insights transactions={transactions} />
          <Transactions
            transactions={transactions}
            onAdd={handleAdd}
            onDelete={handleDelete}
            isAdmin={isAdmin}
          />
        </section>

        {/* Footer */}
        <footer
          style={{
            borderTop: '0.5px solid rgba(255,255,255,0.07)',
            padding: '24px 120px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 12,
            color: 'rgba(255,255,255,0.3)',
            flexWrap: 'wrap',
            gap: 8,
          }}
        >
          <span>© 2026 LOGOIPSUM. All rights reserved.</span>
          <span>Built on EOS · Powered by Web3</span>
        </footer>
      </div>
    </div>
  )
}
