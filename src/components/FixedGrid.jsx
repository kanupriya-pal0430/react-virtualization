import { FixedSizeGrid } from 'react-window'
import styles from './shared.module.css'

const ROWS = 1000
const COLS = 26
const COL_WIDTH = 110
const ROW_HEIGHT = 72

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const accentColors = ['#7c6dfa', '#3de8a0', '#fa6d7c', '#f0b429', '#6dd5fa', '#fa9b6d']

const Cell = ({ columnIndex, rowIndex, style }) => {
  const isHeader = rowIndex === 0
  const isFirstCol = columnIndex === 0

  if (isHeader && isFirstCol) {
    return <div style={style}><div className={styles.cellHead}>Product</div></div>
  }
  if (isHeader) {
    const col = accentColors[columnIndex % accentColors.length]
    return (
      <div style={style}>
        <div className={styles.cellHead} style={{ color: col }}>
          {months[columnIndex % 12]}'{String(Math.floor(columnIndex / 12) + 23).slice(-2)}
        </div>
      </div>
    )
  }
  if (isFirstCol) {
    return (
      <div style={style}>
        <div className={styles.cellFirst}>
          <div className={styles.cellName}>Product {rowIndex}</div>
          <div className={styles.cellSub}>SKU-{String(rowIndex).padStart(4, '0')}</div>
        </div>
      </div>
    )
  }

  const val = ((rowIndex * columnIndex * 137 + rowIndex * 31) % 50000) + 1000
  const isHigh = val > 40000
  const isLow = val < 10000

  return (
    <div style={style}>
      <div className={styles.cell}>
        <div className={styles.cellVal} style={{
          color: isHigh ? '#3de8a0' : isLow ? '#fa6d7c' : '#f0f0f8'
        }}>
          ₹{val.toLocaleString()}
        </div>
      </div>
    </div>
  )
}

export default function FixedGrid() {
  return (
    <div className={styles.demoWrap}>
      <div className={styles.demoMeta}>
        <div className={styles.chip} style={{ background: '#fa6d7c22', color: '#fa6d7c' }}>FixedSizeGrid</div>
        <span className={styles.metaText}>All cells → {COL_WIDTH}×{ROW_HEIGHT}px · {ROWS.toLocaleString()} rows × {COLS} cols · scroll both ways</span>
      </div>

      <div className={styles.codeSnip}>
        <span className={styles.kw}>{'<FixedSizeGrid'}</span>{'\n'}
        {'  '}<span className={styles.prop}>columnCount</span>={'{'}<span className={styles.val}>{COLS}</span>{'}'}{'\n'}
        {'  '}<span className={styles.prop}>columnWidth</span>={'{'}<span className={styles.val}>{COL_WIDTH}</span>{'}'}{'\n'}
        {'  '}<span className={styles.prop}>rowCount</span>={'{'}<span className={styles.val}>{ROWS}</span>{'}'}{'\n'}
        {'  '}<span className={styles.prop}>rowHeight</span>={'{'}<span className={styles.val}>{ROW_HEIGHT}</span>{'}'}{'\n'}
        {'  '}<span className={styles.comment}>{'// callback gets rowIndex AND columnIndex'}</span>{'\n'}
        <span className={styles.kw}>{'/>'}</span>
      </div>

      <div className={styles.listOuter} style={{ borderRadius: 12, overflow: 'hidden' }}>
        <FixedSizeGrid
          columnCount={COLS}
          columnWidth={COL_WIDTH}
          rowCount={ROWS}
          rowHeight={ROW_HEIGHT}
          height={420}
          width={800}
          overscanColumnCount={2}
          overscanRowCount={3}
        >
          {Cell}
        </FixedSizeGrid>
      </div>

      <div className={styles.note}>
        Concept: 2D virtualization — only cells in <strong>visible viewport</strong> render. Scroll right + down to explore {(ROWS * COLS).toLocaleString()} cells.
      </div>
    </div>
  )
}
