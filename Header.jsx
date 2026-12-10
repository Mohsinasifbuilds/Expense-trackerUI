import styles from './Header.module.css'
function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <h1>💰 Expense Tracker</h1>
        <p>Track your money smartly</p>
      </div>
    </header>
  )
}
export default Header
