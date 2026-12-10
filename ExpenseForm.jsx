import { useState, useEffect } from 'react'
import styles from './ExpenseForm.module.css'
const initial = { title: '', amount: '', category: 'Food', date: new Date().toISOString().slice(0,10), description: '' }
function ExpenseForm({ onSubmit, editing, onCancel }) {
  const [form, setForm] = useState(initial)
  useEffect(() => {
    if (editing) setForm(editing)
    else setForm(initial)
  }, [editing])
  const handle = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const submit = (e) => {
    e.preventDefault()
    if (!form.title || !form.amount) return alert('Title and Amount required')
    onSubmit(form)
    setForm(initial)
  }
  return (
    <form className={styles.form} onSubmit={submit}>
      <h3>{editing ? 'Edit Expense' : 'Add New Expense'}</h3>
      <div className={styles.grid}>
        <input name="title" placeholder="Title e.g. Lunch" value={form.title} onChange={handle} />
        <input name="amount" type="number" placeholder="Amount" value={form.amount} onChange={handle} />
        <select name="category" value={form.category} onChange={handle}>
          <option>Food</option><option>Transport</option><option>Shopping</option><option>Bills</option><option>Health</option><option>Entertainment</option><option>Other</option>
        </select>
        <input name="date" type="date" value={form.date} onChange={handle} />
        <textarea name="description" placeholder="Description (optional)" value={form.description} onChange={handle} className={styles.full} />
      </div>
      <div className={styles.btns}>
        <button type="submit" className={styles.add}>{editing ? 'Update Expense' : '+ Add Expense'}</button>
        {editing && <button type="button" onClick={onCancel} className={styles.cancel}>Cancel</button>}
      </div>
    </form>
  )
}
export default ExpenseForm
