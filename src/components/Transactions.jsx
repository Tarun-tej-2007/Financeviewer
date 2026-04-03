import React, { useState, useMemo } from 'react'
import { CATEGORIES } from '../data'

export default function Transactions({ transactions, onAdd, onDelete, isAdmin }) {
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [sortBy, setSortBy] = useState('newest')
  const [showForm, setShowForm] = useState(false)

  // Form state
  const [fNote, setFNote] = useState('')
  const [fAmt, setFAmt] = useState('')
  const [fCat, setFCat] = useState('Salary')
  const [fType, setFType] = useState('income')
  const [error, setError] = useState('')

  const filtered = useMemo(() => {
    let list = [...transactions]
    if (search) {
      const q = search.toLowerCase()
      list = list.filter(
        (t) => t.note.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)
      )
    }
    if (typeFilter !== 'all') list = list.filter((t) => t.type === typeFilter)
    if (sortBy === 'newest') list.sort((a, b) => new Date(b.date) - new Date(a.date))
    else if (sortBy === 'highest') list.sort((a, b) => b.amount - a.amount)
    else list.sort((a, b) => a.amount - b.amount)
    return list
  }, [transactions, search, typeFilter, sortBy])

  function handleAdd() {
    if (!fNote.trim()) return setError('Description is required.')
    const amt = parseFloat(fAmt)
    if (isNaN(amt) || amt <= 0) return setError('Enter a valid amount.')
    setError('')
    onAdd({ note: fNote.trim(), amount: amt, category: fCat, type: fType })
    setFNote('')
    setFAmt('')
    setFCat('Salary')
    setFType('income')
    setShowForm(false)
  }

  const inputStyle = {
    background: 'rgba(255,255,255,0.07)',
    border: '0.5px solid rgba(255,255,255,0.15)',
    borderRadius: 8,
    padding: '9px 12px',
    fontSize: 13,
    color: '#fff',
    fontFamily: 'General Sans, sans-serif',
    outline: 'none',
    width: '100%',
  }

  return (
    <div>
      {/* Header row */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 20,
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div style={{ fontSize: 16, fontWeight: 600 }}>Transactions</div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search transactions..."
            style={{ ...inputStyle, width: 220 }}
          />
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            style={{ ...inputStyle, width: 'auto', cursor: 'pointer' }}
          >
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{ ...inputStyle, width: 'auto', cursor: 'pointer' }}
          >
            <option value="newest">Newest</option>
            <option value="highest">Highest</option>
            <option value="lowest">Lowest</option>
          </select>
          {isAdmin && (
            <button
              onClick={() => setShowForm(!showForm)}
              style={{
                background: showForm ? 'rgba(255,255,255,0.14)' : 'rgba(255,255,255,0.08)',
                border: '0.5px solid rgba(255,255,255,0.15)',
                borderRadius: 8,
                padding: '8px 16px',
                fontSize: 13,
                fontWeight: 500,
                color: '#fff',
                fontFamily: 'General Sans, sans-serif',
                cursor: 'pointer',
                transition: 'background 0.2s',
              }}
            >
              {showForm ? '✕ Cancel' : '+ Add Transaction'}
            </button>
          )}
        </div>
      </div>

      {/* Add Transaction Form */}
      {isAdmin && showForm && (
        <div
          className="glass-card"
          style={{
            padding: 24,
            marginBottom: 20,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr)) auto',
            gap: 12,
            alignItems: 'end',
          }}
        >
          <div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.7px', marginBottom: 6 }}>
              Description
            </div>
            <input
              value={fNote}
              onChange={(e) => setFNote(e.target.value)}
              placeholder="e.g. Salary"
              style={inputStyle}
            />
          </div>
          <div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.7px', marginBottom: 6 }}>
              Amount ($)
            </div>
            <input
              type="number"
              value={fAmt}
              onChange={(e) => setFAmt(e.target.value)}
              placeholder="0.00"
              min="0"
              style={inputStyle}
            />
          </div>
          <div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.7px', marginBottom: 6 }}>
              Category
            </div>
            <select value={fCat} onChange={(e) => setFCat(e.target.value)} style={{ ...inputStyle, cursor: 'pointer' }}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c} style={{ background: '#111' }}>{c}</option>
              ))}
            </select>
          </div>
          <div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.7px', marginBottom: 6 }}>
              Type
            </div>
            <select value={fType} onChange={(e) => setFType(e.target.value)} style={{ ...inputStyle, cursor: 'pointer' }}>
              <option value="income" style={{ background: '#111' }}>Income</option>
              <option value="expense" style={{ background: '#111' }}>Expense</option>
            </select>
          </div>
          <div>
            {error && <div style={{ fontSize: 11, color: '#f87171', marginBottom: 6 }}>{error}</div>}
            <button
              onClick={handleAdd}
              style={{
                background: 'rgba(255,255,255,0.9)',
                color: '#000',
                border: 'none',
                borderRadius: 8,
                padding: '9px 20px',
                fontSize: 13,
                fontWeight: 600,
                fontFamily: 'General Sans, sans-serif',
                cursor: 'pointer',
                whiteSpace: 'nowrap',
                transition: 'background 0.2s',
                width: '100%',
              }}
            >
              Add
            </button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="glass-card" style={{ overflow: 'hidden', padding: 0 }}>
        {filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 48, color: 'rgba(255,255,255,0.3)', fontSize: 14 }}>
            {search || typeFilter !== 'all' ? 'No transactions match your filters.' : 'No transactions yet.'}
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr>
                {['Date', 'Description', 'Category', 'Type', 'Amount', ...(isAdmin ? ['Action'] : [])].map(
                  (h) => (
                    <th
                      key={h}
                      style={{
                        fontSize: 11,
                        color: 'rgba(255,255,255,0.3)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.8px',
                        padding: '10px 16px',
                        textAlign: 'left',
                        borderBottom: '0.5px solid rgba(255,255,255,0.07)',
                        fontWeight: 500,
                      }}
                    >
                      {h}
                    </th>
                  )
                )}
              </tr>
            </thead>
            <tbody>
              {filtered.map((tx, i) => (
                <tr
                  key={tx.id}
                  style={{
                    borderBottom:
                      i < filtered.length - 1 ? '0.5px solid rgba(255,255,255,0.05)' : 'none',
                    transition: 'background 0.15s',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255,255,255,0.025)')}
                  onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                >
                  <td style={{ padding: '14px 16px', fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>
                    {tx.date}
                  </td>
                  <td style={{ padding: '14px 16px', fontSize: 13 }}>{tx.note}</td>
                  <td style={{ padding: '14px 16px', fontSize: 13, color: 'rgba(255,255,255,0.5)' }}>
                    {tx.category}
                  </td>
                  <td style={{ padding: '14px 16px' }}>
                    <span className={`badge-${tx.type}`}>{tx.type}</span>
                  </td>
                  <td
                    style={{
                      padding: '14px 16px',
                      fontSize: 13,
                      fontWeight: 600,
                      color: tx.type === 'income' ? '#4ade80' : '#f87171',
                    }}
                  >
                    {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString()}
                  </td>
                  {isAdmin && (
                    <td style={{ padding: '14px 16px' }}>
                      <button
                        onClick={() => onDelete(tx.id)}
                        style={{
                          background: 'transparent',
                          border: '0.5px solid rgba(248,113,113,0.3)',
                          color: '#f87171',
                          borderRadius: 6,
                          padding: '4px 10px',
                          fontSize: 11,
                          fontFamily: 'General Sans, sans-serif',
                          cursor: 'pointer',
                          transition: 'background 0.2s',
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(248,113,113,0.1)')}
                        onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
                      >
                        Delete
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
