import { Link } from 'react-router-dom'
import CardActions from '../components/common/CardActions'

export default function TopItem({ to, image, title, score }) {
  return (
    <div className="card-wrap card-wrap-top">
      <Link className="top-item" to={to}>
        <div className="thumb-sm" style={{ backgroundImage: `url('${image}')` }} />
        <div className="meta">
          <div className="title">{title}</div>
          <div className="score">{score}</div>
        </div>
      </Link>
      <CardActions id={to} title={title} />
    </div>
  )
}
