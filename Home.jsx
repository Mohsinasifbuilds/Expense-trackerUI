import { useState, useEffect, useMemo } from 'react'
import Header from '../../components/Header/Header.jsx'
import Summary from '../../components/Summary/Summary.jsx'
import ExpenseForm from '../../components/ExpenseForm/ExpenseForm.jsx'
import SearchBar from '../../components/SearchBar/SearchBar.jsx'
import ExpenseCard from '../../components/ExpenseCard/ExpenseCard.jsx'
import styles from './Home.module.css'
const CATEGORIES = ["All", "Food", "Transport", "Shopping", "Bills", "Health", "Entertainment", "Other"]
function Home() {
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses')
    return saved ? JSON.parse(saved) : []
  })
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [editing, setEditing] = useState(null)
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses))
  }, [expenses])
  const addOrUpdate = (data) => {
    if (editing) {
      setExpenses(prev => prev.map(e => e.id === editing.id ? { ...data, id: editing.id } : e))
      setEditing(null)
    } else {
      setExpenses(prev => [{ ...data, id: Date.now() }, ...prev])
    }
  }
  const deleteExpense = (id) => {
    setExpenses(prev => prev.filter(e => e.id !== id))
  }
  const filtered = useMemo(() => {
    return expenses.filter(e => {
      const matchSearch = e.title.toLowerCase().includes(search.toLowerCase()) || e.description.toLowerCase().includes(search.toLowerCase())
      const matchCat = filter === 'All' || e.category === filter
      return matchSearch && matchCat
    })
  }, [expenses, search, filter])
  return (
    <div>
      <Header />
      <div className={styles.container}>
        <Summary expenses={expenses} />
        <ExpenseForm onSubmit={addOrUpdate} editing={editing} onCancel={() => setEditing(null)} />
        <SearchBar search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} categories={CATEGORIES} />
        <h3 className={styles.listTitle}>Your Expenses ({filtered.length})</h3>
        {filtered.length === 0 ? (
          <p className={styles.empty}>No expenses found. Add your first expense!</p>
        ) : (
          <div className={styles.grid}>
            {filtered.map(exp => (
              <ExpenseCard key={exp.id} expense={exp} onEdit={setEditing} onDelete={deleteExpense} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
export default Home
