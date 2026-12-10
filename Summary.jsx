import styles from './Summary.module.css'
function Summary({ expenses }) {
  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0)
  const thisMonth = expenses.filter(e => {
    const d = new Date(e.date)
    const now = new Date()
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear()
  }).reduce((sum, e) => sum + Number(e.amount), 0)
  return (
    <div className={styles.row}>
      <div className={styles.card}><span>Total Spent</span><h2>Rs {total.toLocaleString()}</h2></div>
      <div className={styles.card}><span>This Month</span><h2>Rs {thisMonth.toLocaleString()}</h2></div>
      <div className={styles.card}><span>Total Expenses</span><h2>{expenses.length}</h2></div>
      <div className={styles.card}><span>Categories</span><h2>{new Set(expenses.map(e => e.category)).size}</h2></div>
    </div>
  )
}
export default Summary
