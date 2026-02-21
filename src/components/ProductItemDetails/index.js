// Write your code here
import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'
import Loader from 'react-loader-spinner'
import {BsPlusSquare, BsDashSquare} from 'react-icons/bs'

import Header from '../Header'
import SimilarProductItem from '../SimilarProductItem'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  inProgress: 'IN_PROGRESS',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

class ProductItemDetails extends Component {
  state = {
    apiStatus: apiStatusConstants.initial,
    product: null,
    similarProducts: [],
    quantity: 1,
  }

  componentDidMount() {
    this.getProductDetails()
  }

  getProductDetails = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {match} = this.props
    const {params} = match
    const {id} = params

    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/products/${id}`
    const options = {
      method: 'GET',
      headers: {Authorization: `Bearer ${jwtToken}`},
    }

    try {
      const response = await fetch(url, options)
      if (response.ok) {
        const data = await response.json()
        const product = {
          id: data.id,
          imageUrl: data.image_url,
          title: data.title,
          price: data.price,
          description: data.description,
          brand: data.brand,
          totalReviews: data.total_reviews,
          rating: data.rating,
          availability: data.availability,
        }
        const similarProducts = data.similar_products.map(item => ({
          id: item.id,
          imageUrl: item.image_url,
          title: item.title,
          brand: item.brand,
          price: item.price,
          rating: item.rating,
        }))
        this.setState({
          product,
          similarProducts,
          apiStatus: apiStatusConstants.success,
        })
      } else {
        this.setState({apiStatus: apiStatusConstants.failure})
      }
    } catch {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onIncrement = () => this.setState(prev => ({quantity: prev.quantity + 1}))

  onDecrement = () =>
    this.setState(prev => ({quantity: Math.max(1, prev.quantity - 1)}))

  onContinueShopping = () => {
    const {history} = this.props
    history.replace('/products')
  }

  renderLoader = () => (
    <div data-testid="loader" className="product-details-loader">
      <Loader type="ThreeDots" color="#0b69ff" height={80} width={80} />
    </div>
  )

  renderFailureView = () => (
    <div className="product-details-failure">
      <Header />
      <div className="failure-content">
        <img
          src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-error-view-img.png"
          alt="failure view"
          className="failure-img"
        />
        <h1>Product Not Found</h1>
        <button
          type="button"
          className="continue-btn"
          onClick={this.onContinueShopping}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  )

  renderSuccessView = () => {
    const {product, similarProducts, quantity} = this.state
    if (!product) return null

    return (
      <>
        <Header />
        <div className="product-item-details">
          <img src={product.imageUrl} alt="product" className="product-image" />
          <div className="details-pane">
            <h1 className="title">{product.title}</h1>
            <p className="price">Rs {product.price}/-</p>
            <div className="rating-reviews">
              <p className="rating">{product.rating} ★</p>
              <p className="reviews">{product.totalReviews} Reviews</p>
            </div>
            <p className="description">{product.description}</p>
            <p className="label">
              <span className="muted">Available:</span> {product.availability}
            </p>
            <p className="label">
              <span className="muted">Brand:</span> {product.brand}
            </p>
            <hr className="separator" />
            <div className="quantity-controls">
              <button
                type="button"
                data-testid="minus"
                className="qty-btn"
                onClick={this.onDecrement}
              >
                <BsDashSquare />
              </button>
              <p className="qty-count">{quantity}</p>
              <button
                type="button"
                data-testid="plus"
                className="qty-btn"
                onClick={this.onIncrement}
              >
                <BsPlusSquare />
              </button>
            </div>
            <button type="button" className="add-to-cart-btn">
              ADD TO CART
            </button>
          </div>
        </div>
        <div className="similar-products-section">
          <h1 className="similar-heading">Similar Products</h1>
          <ul className="similar-list">
            {similarProducts.map(item => (
              <SimilarProductItem key={item.id} product={item} />
            ))}
          </ul>
        </div>
      </>
    )
  }

  renderProductDetails = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return this.renderLoader()
      case apiStatusConstants.success:
        return this.renderSuccessView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken === undefined) {
      return <Redirect to="/login" />
    }
    return (
      <div className="product-details-page">{this.renderProductDetails()}</div>
    )
  }
}

export default ProductItemDetails
