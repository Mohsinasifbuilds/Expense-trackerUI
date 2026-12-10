import styles from './SearchBar.module.css'
function SearchBar({ search, setSearch, filter, setFilter, categories }) {
  return (
    <div className={styles.bar}>
      <input placeholder="🔍 Search by title..." value={search} onChange={e => setSearch(e.target.value)} />
      <select value={filter} onChange={e => setFilter(e.target.value)}>
        {categories.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
    </div>
  )
}
export default SearchBar
