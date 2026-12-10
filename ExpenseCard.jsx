import styles from './ExpenseCard.module.css'
const colors = { Food: '#f97316', Transport: '#0ea5e9', Shopping: '#ec4899', Bills: '#ef4444', Health: '#22c55e', Entertainment: '#a855f7', Other: '#64748b' }
function ExpenseCard({ expense, onEdit, onDelete }) {
  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <span className={styles.badge} style={{ background: colors[expense.category] || '#64748b' }}>{expense.category}</span>
        <span className={styles.date}>{expense.date}</span>
      </div>
      <h3>{expense.title}</h3>
      <p className={styles.desc}>{expense.description || 'No description'}</p>
      <div className={styles.bottom}>
        <b className={styles.amount}>Rs {Number(expense.amount).toLocaleString()}</b>
        <div>
          <button className={styles.edit} onClick={() => onEdit(expense)}>Edit</button>
          <button className={styles.delete} onClick={() => onDelete(expense.id)}>Delete</button>
        </div>
      </div>
    </div>
  )
}
export default ExpenseCard
