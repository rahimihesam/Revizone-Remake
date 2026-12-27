import { useState } from 'react'
import { useReaction } from '../../hooks/useReactions'

const BUTTONS = {
  like: {
    on: 'برداشتن لایک',
    off: 'لایک',
    path: 'M12 20.5S3.5 15.6 3.5 9.3A4.8 4.8 0 0 1 12 6.2a4.8 4.8 0 0 1 8.5 3.1c0 6.3-8.5 11.2-8.5 11.2Z',
  },
  save: {
    on: 'حذف از ذخیره‌ها',
    off: 'ذخیره',
    path: 'M6.5 3.5h11a1 1 0 0 1 1 1v16L12 16.2l-6.5 4.3v-16a1 1 0 0 1 1-1Z',
  },
}

function ActionButton({ type, id, title }) {
  const [active, toggle] = useReaction(type, id)
  // set only by a click, so saved items do not animate again on page load
  const [anim, setAnim] = useState('')
  const { on, off, path } = BUTTONS[type]

  return (
    <button
      type="button"
      className={`action action-${type} ${active ? 'is-active' : ''} ${anim}`}
      aria-pressed={active}
      aria-label={`${off}: ${title}`}
      title={active ? on : off}
      onClick={() => {
        setAnim(active ? 'anim-off' : 'anim-on')
        toggle()
      }}
      onAnimationEnd={(e) => e.target === e.currentTarget.firstElementChild && setAnim('')}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d={path} />
      </svg>
    </button>
  )
}

export default function CardActions({ id, title }) {
  return (
    <div className="card-actions">
      <ActionButton type="like" id={id} title={title} />
      <ActionButton type="save" id={id} title={title} />
    </div>
  )
}
