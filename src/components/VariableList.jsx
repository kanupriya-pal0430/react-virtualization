import { VariableSizeList } from 'react-window'
import styles from './shared.module.css'

const TOTAL = 5000

const messages = Array.from({ length: TOTAL }, (_, i) => {
  const words = 5 + ((i * 31 + i * i * 7) % 40)
  const isMe = i % 3 === 0
  return {
    id: i + 1,
    user: isMe ? 'You' : `User_${(i % 12) + 1}`,
    isMe,
    text: Array.from({ length: words }, (_, w) =>
      ['great', 'looks', 'done', 'works', 'fix', 'merge', 'deploy', 'review', 'lgtm', 'ship', 'test', 'bug', 'feature', 'sprint'][
        (i + w) % 14
      ]
    ).join(' '),
    time: `${String(Math.floor(i / 60) % 24).padStart(2, '0')}:${String(i % 60).padStart(2, '0')}`,
    lines: Math.ceil(words / 8),
  }
})

// Height depends on content length
const getItemSize = (index) => {
  const lines = messages[index].lines
  return 36 + lines * 20 + 12
}

const Row = ({ index, style }) => {
  const msg = messages[index]
  return (
    <div style={{ ...style, padding: '4px 12px' }}>
      <div className={styles.msgRow} style={{ justifyContent: msg.isMe ? 'flex-end' : 'flex-start' }}>
        {!msg.isMe && <div className={styles.avatar}>{msg.user.slice(0, 2)}</div>}
        <div className={styles.bubble} style={{
          background: msg.isMe ? '#7c6dfa22' : '#18181f',
          borderColor: msg.isMe ? '#7c6dfa44' : '#2a2a35',
          borderRadius: msg.isMe ? '12px 12px 4px 12px' : '12px 12px 12px 4px',
        }}>
          <div className={styles.bubbleUser} style={{ color: msg.isMe ? '#7c6dfa' : '#3de8a0' }}>
            {msg.user} <span className={styles.bubbleTime}>{msg.time}</span>
          </div>
          <div className={styles.bubbleText}>{msg.text}</div>
        </div>
        {msg.isMe && <div className={styles.avatar} style={{ background: '#7c6dfa22', color: '#7c6dfa' }}>ME</div>}
      </div>
    </div>
  )
}

export default function VariableList() {
  return (
    <div className={styles.demoWrap}>
      <div className={styles.demoMeta}>
        <div className={styles.chip} style={{ background: '#3de8a022', color: '#3de8a0' }}>VariableSizeList</div>
        <span className={styles.metaText}>Each row → different height · {TOTAL.toLocaleString()} messages</span>
      </div>

      <div className={styles.codeSnip}>
        <span className={styles.kw}>{'const'}</span>{' getItemSize = (index) => heights[index]\n\n'}
        <span className={styles.kw}>{'<VariableSizeList'}</span>{'\n'}
        {'  '}<span className={styles.prop}>itemCount</span>={'{'}<span className={styles.val}>{TOTAL}</span>{'}'}{'\n'}
        {'  '}<span className={styles.prop}>itemSize</span>={'{'}
        <span className={styles.val}>getItemSize</span>{'}'}<span className={styles.comment}>  {/* function! */}</span>{'\n'}
        {'  '}<span className={styles.prop}>height</span>={'{'}<span className={styles.val}>420</span>{'}'}{'\n'}
        <span className={styles.kw}>{'/>'}</span>
      </div>

      <div className={styles.listOuter} style={{ borderRadius: 12 }}>
        <VariableSizeList
          height={420}
          itemCount={TOTAL}
          itemSize={getItemSize}
          width="100%"
          overscanCount={3}
        >
          {Row}
        </VariableSizeList>
      </div>

      <div className={styles.note}>
        Concept: <strong>itemSize is a function</strong> → called per item to get height. Useful for chat, comments, feeds.
      </div>
    </div>
  )
}
