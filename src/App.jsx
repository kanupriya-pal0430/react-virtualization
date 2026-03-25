import { useState } from 'react'
import FixedList from './components/FixedList'
import VariableList from './components/VariableList'
import FixedGrid from './components/FixedGrid'
import VariableGrid from './components/VariableGrid'
import './App.css'

const TABS = [
  {
    id: 'fixed-list',
    label: 'FixedSizeList',
    tag: '1D',
    color: '#7c6dfa',
    desc: 'Same height rows',
    component: <FixedList />,
  },
  {
    id: 'variable-list',
    label: 'VariableSizeList',
    tag: '1D',
    color: '#3de8a0',
    desc: 'Different height rows',
    component: <VariableList />,
  },
  {
    id: 'fixed-grid',
    label: 'FixedSizeGrid',
    tag: '2D',
    color: '#fa6d7c',
    desc: 'Same size cells',
    component: <FixedGrid />,
  },
  {
    id: 'variable-grid',
    label: 'VariableSizeGrid',
    tag: '2D',
    color: '#f0b429',
    desc: 'Different size cells',
    component: <VariableGrid />,
  },
]

export default function App() {
  const [active, setActive] = useState(0)

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-main">react-window</span>
            <span className="logo-sub">all 4 components</span>
          </div>
          <div className="header-meta">
            <span className="meta-item">Virtual scrolling demo</span>
            <span className="meta-dot" />
            <span className="meta-item">10,000+ items, smooth scroll</span>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="tabs">
          {TABS.map((tab, i) => (
            <button
              key={tab.id}
              className={`tab ${active === i ? 'tab-active' : ''}`}
              onClick={() => setActive(i)}
              style={{ '--accent': tab.color }}
            >
              <span className="tab-tag" style={{ background: tab.color + '22', color: tab.color }}>
                {tab.tag}
              </span>
              <span className="tab-label">{tab.label}</span>
              <span className="tab-desc">{tab.desc}</span>
            </button>
          ))}
        </div>

        <div className="content">
          {TABS[active].component}
        </div>
      </main>

      <footer className="footer">
        <span>All 4 components from </span>
        <code>react-window</code>
        <span> — virtualization keeps DOM lean regardless of data size</span>
      </footer>
    </div>
  )
}
