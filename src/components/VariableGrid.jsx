import { VariableSizeGrid } from 'react-window'
import styles from './shared.module.css'

const ROWS = 500
const COLS = 20

const colHeaders = ['#', 'Product Name', 'Category', 'Brand', 'Price', 'Stock', 'Rating', 'Orders', 'Revenue', 'Returns', 'Margin', 'Region', 'Supplier', 'Lead Time', 'Weight', 'Tags', 'Launched', 'Updated', 'Score', 'Flag']
const categories = ['Electronics', 'Clothing', 'Books', 'Home', 'Sports', 'Food', 'Toys', 'Auto']
const brands = ['BrandA', 'BrandX', 'NovaCo', 'PrimeTech', 'ZenBrand']

// Column widths vary — first col narrow, name col wide, rest medium
const colWidths = [50, 180, 110, 90, 80, 70, 70, 70, 90, 75, 70, 90, 100, 80, 70, 100, 90, 90, 70, 50]
const getColumnWidth = (index) => colWidths[index] || 90

// Row heights vary — header is taller, every 5th row is an expandable summary row
const getRowHeight = (index) => {
  if (index === 0) return 44
  if (index % 5 === 0) return 80
  return 54
}

const accentColors = ['#7c6dfa', '#3de8a0', '#fa6d7c', '#f0b429', '#6dd5fa']

const Cell = ({ columnIndex, rowIndex, style }) => {
  const isHeader = rowIndex === 0
  const isSummary = rowIndex % 5 === 0 && rowIndex !== 0

  const baseStyle = {
    ...style,
    borderRight: '1px solid #2a2a35',
    borderBottom: '1px solid #2a2a35',
  }

  if (isHeader) {
    return (
      <div style={baseStyle}>
        <div className={styles.vgHead} style={{ color: accentColors[columnIndex % 5] }}>
          {colHeaders[columnIndex]}
        </div>
      </div>
    )
  }

  if (columnIndex === 0) {
    return (
      <div style={baseStyle}>
        <div className={styles.vgCell} style={{ color: '#4a4a66', fontSize: 11 }}>{rowIndex}</div>
      </div>
    )
  }

  if (isSummary && columnIndex === 1) {
    return (
      <div style={{ ...baseStyle, background: '#18181f' }}>
        <div className={styles.vgSummary}>
          <div style={{ color: '#7c6dfa', fontSize: 11, fontWeight: 500 }}>SUMMARY ROW {Math.floor(rowIndex / 5)}</div>
          <div style={{ color: '#4a4a66', fontSize: 10 }}>Subtotal for products {rowIndex - 4}–{rowIndex}</div>
        </div>
      </div>
    )
  }

  if (isSummary) {
    const sumVal = ((rowIndex * columnIndex * 41) % 99000) + 1000
    return (
      <div style={{ ...baseStyle, background: '#18181f' }}>
        <div className={styles.vgCell} style={{ color: '#7c6dfa88', fontSize: 11 }}>
          {columnIndex >= 4 && columnIndex <= 9 ? `₹${sumVal.toLocaleString()}` : '—'}
        </div>
      </div>
    )
  }

  // Normal cells
  const vals = [
    rowIndex,
    `Product ${String(rowIndex).padStart(4, '0')}`,
    categories[rowIndex % 8],
    brands[rowIndex % 5],
    `₹${((rowIndex * 137 + 99) % 9900) + 100}`,
    `${((rowIndex * 31) % 500) + 10}`,
    `${(3 + (rowIndex % 2)).toFixed(1)}★`,
    `${((rowIndex * 41) % 990) + 10}`,
    `₹${(((rowIndex * 137 + 99) % 9900) * ((rowIndex * 41) % 990)).toLocaleString()}`,
    `${(rowIndex % 15)}%`,
    `${(15 + (rowIndex % 30))}%`,
    ['North', 'South', 'East', 'West'][rowIndex % 4],
    `Supplier ${(rowIndex % 8) + 1}`,
    `${(rowIndex % 14) + 1}d`,
    `${((rowIndex * 13) % 10) + 0.5}kg`,
    ['sale', 'new', 'top', 'eco'][rowIndex % 4],
    `2${22 + (rowIndex % 3)}-${String((rowIndex % 12) + 1).padStart(2, '0')}`,
    `2024-${String((rowIndex % 12) + 1).padStart(2, '0')}`,
    `${(60 + (rowIndex % 40))}`,
    rowIndex % 7 === 0 ? 'Y' : '—',
  ]

  const isNumericHigh = columnIndex === 4 && parseInt(vals[4].replace(/\D/g, '')) > 8000
  const color = isNumericHigh ? '#3de8a0' : 'var(--text)'

  return (
    <div style={baseStyle}>
      <div className={styles.vgCell} style={{ color, fontSize: columnIndex === 1 ? 13 : 12 }}>
        {vals[columnIndex]}
      </div>
    </div>
  )
}

export default function VariableGrid() {
  return (
    <div className={styles.demoWrap}>
      <div className={styles.demoMeta}>
        <div className={styles.chip} style={{ background: '#f0b42922', color: '#f0b429' }}>VariableSizeGrid</div>
        <span className={styles.metaText}>Variable rows + columns · {ROWS} rows × {COLS} cols · summary rows every 5th</span>
      </div>

      <div className={styles.codeSnip}>
        <span className={styles.kw}>{'const'}</span>{' getColWidth = (i) => colWidths[i]\n'}
        <span className={styles.kw}>{'const'}</span>{' getRowHeight = (i) => i % 5 === 0 ? 80 : 54\n\n'}
        <span className={styles.kw}>{'<VariableSizeGrid'}</span>{'\n'}
        {'  '}<span className={styles.prop}>columnWidth</span>={'{'}
        <span className={styles.val}>getColWidth</span>{'}'}{' '}<span className={styles.comment}>{'// function'}</span>{'\n'}
        {'  '}<span className={styles.prop}>rowHeight</span>={'{'}
        <span className={styles.val}>getRowHeight</span>{'}'}{' '}<span className={styles.comment}>{'// function'}</span>{'\n'}
        <span className={styles.kw}>{'/>'}</span>
      </div>

      <div className={styles.listOuter} style={{ borderRadius: 12, overflow: 'hidden' }}>
        <VariableSizeGrid
          columnCount={COLS}
          columnWidth={getColumnWidth}
          rowCount={ROWS}
          rowHeight={getRowHeight}
          height={420}
          width={800}
          overscanColumnCount={2}
          overscanRowCount={2}
        >
          {Cell}
        </VariableSizeGrid>
      </div>

      <div className={styles.note}>
        Concept: Both <strong>columnWidth and rowHeight are functions</strong>. Every 5th row is a summary row (80px tall). Most complex — use only when truly needed.
      </div>
    </div>
  )
}
