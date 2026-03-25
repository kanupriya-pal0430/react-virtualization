import { FixedSizeList } from 'react-window'
import styles from './shared.module.css'

const TOTAL = 10000
const ITEM_HEIGHT = 56

const categories = ['Electronics', 'Clothing', 'Books', 'Home', 'Sports']
const statuses = ['In Stock', 'Low Stock', 'Out of Stock']
const statusColors = ['#3de8a0', '#f0b429', '#fa6d7c']

const products = Array.from({ length: TOTAL }, (_, i) => ({
  id: i + 1,
  name: `Product ${String(i + 1).padStart(5, '0')}`,
  category: categories[i % 5],
  price: ((i * 137 + 99) % 9900) + 100,
  status: statuses[i % 3],
  statusColor: statusColors[i % 3],
}))

const Row = ({ index, style }) => {
  const item = products[index]
  return (
    <div style={style}>
      <div className={styles.row}>
        <div className={styles.rowIndex}>{index + 1}</div>
        <div className={styles.rowMain}>
          <span className={styles.rowName}>{item.name}</span>
          <span className={styles.rowSub}>{item.category}</span>
        </div>
        <span className={styles.price}>₹{item.price.toLocaleString()}</span>
        <span className={styles.badge} style={{ color: item.statusColor, borderColor: item.statusColor + '44' }}>
          {item.status}
        </span>
      </div>
    </div>
  )
}

export default function FixedList() {
  return (
    <div className={styles.demoWrap}>
      <div className={styles.demoMeta}>
        <div className={styles.chip} style={{ background: '#7c6dfa22', color: '#7c6dfa' }}>FixedSizeList</div>
        <span className={styles.metaText}>All rows → same height ({ITEM_HEIGHT}px) · {TOTAL.toLocaleString()} items</span>
      </div>

      <div className={styles.codeSnip}>
        <span className={styles.kw}>{'<FixedSizeList'}</span>{'\n'}
        {'  '}<span className={styles.prop}>itemCount</span>={'{'}<span className={styles.val}>{TOTAL}</span>{'}'}{'\n'}
        {'  '}<span className={styles.prop}>itemSize</span>={'{'}<span className={styles.val}>{ITEM_HEIGHT}</span>{'}'}{'\n'}
        {'  '}<span className={styles.prop}>height</span>={'{'}<span className={styles.val}>420</span>{'}'}{'\n'}
        <span className={styles.kw}>{'/>'}</span>
      </div>

      <div className={styles.listHeader}>
        <span style={{ width: 40 }}>#</span>
        <span style={{ flex: 1 }}>Product</span>
        <span style={{ width: 100 }}>Price</span>
        <span style={{ width: 100 }}>Status</span>
      </div>

      <div className={styles.listOuter}>
        <FixedSizeList
          height={420}
          itemCount={TOTAL}
          itemSize={ITEM_HEIGHT}
          width="100%"
          overscanCount={5}
        >
          {Row}
        </FixedSizeList>
      </div>

      <div className={styles.note}>
        Concept: Every row is exactly <strong>{ITEM_HEIGHT}px</strong>. Browser calculates position instantly → O(1) lookup.
      </div>
    </div>
  )
}
