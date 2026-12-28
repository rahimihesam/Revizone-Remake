import { Link } from 'react-router-dom'
import CardActions from '../components/common/CardActions'

export default function ArticleCard({ to, image, title, lead }) {
  return (
    <div className="card-wrap card-wrap-article">
      <Link className="article" to={to}>
        <div className="a-thumb" style={{ backgroundImage: `url('${image}')` }} />
        <div className="a-text">
          <div className="a-title">{title}</div>
          <div className="a-lead">{lead}</div>
        </div>
      </Link>
      <CardActions id={to} title={title} />
    </div>
  )
}
