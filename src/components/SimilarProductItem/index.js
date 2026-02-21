// Write your code here
import './index.css'

const SimilarProductItem = ({product}) => {
  const {imageUrl, title, brand, price, rating} = product

  return (
    <li className="similar-product-card">
      <img
        src={imageUrl}
        alt={`similar product ${title}`}
        className="similar-img"
      />
      <h1 className="similar-title">{title}</h1>
      <p className="similar-brand">by {brand}</p>
      <div className="similar-meta">
        <p className="similar-price">Rs {price}/-</p>
        <p className="similar-rating">{rating} ★</p>
      </div>
    </li>
  )
}

export default SimilarProductItem
