import { Link } from 'react-router-dom'
import CardActions from '../components/common/CardActions'

export default function ReviewCard({ to, image, title, sub, rating }) {
  return (
    <div className="card-wrap card-wrap-review">
      <Link className="card" role="article" to={to}>
        <div className="thumb" style={{ backgroundImage: `url('${image}')` }} />
        <div className="meta">
          <div className="title">{title}</div>
          <div className="sub">{sub}</div>
          <div className="rating">{rating}</div>
        </div>
      </Link>
      <CardActions id={to} title={title} />
    </div>
  )
}
