import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { toast } from 'react-toastify'

const API_URL = 'http://localhost:4000'
const DOLLAR_TO_INR = 92.65

const formatPrice = (price) => `₹${Math.floor(Number(price) * DOLLAR_TO_INR).toFixed(2)}`

const AddCarts = () => {
  const { id: productId } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [adding, setAdding] = useState(false)

  useEffect(() => {
    let isMounted = true

    const fetchProduct = async () => {
      try {
        const response = await axios.get(`${API_URL}/products/${productId}`)
        if (isMounted) {
          setProduct(response.data)
        }
      } catch {
        if (isMounted) {
          toast.error('Unable to load this product')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    fetchProduct()
    return () => {
      isMounted = false
    }
  }, [productId])

  const addToCart = async () => {
    if (!product) {
      return
    }

    setAdding(true)
    try {
      const response = await axios.get(`${API_URL}/carts`)
      const existingItem = response.data.find(
        (item) => String(item.productId) === String(product.id)
      )

      if (existingItem) {
        await axios.patch(`${API_URL}/carts/${existingItem.id}`, {
          quantity: Number(existingItem.quantity || 1) + 1
        })
      } else {
        await axios.post(`${API_URL}/carts`, {
          productId: String(product.id),
          title: product.title,
          price: Number(product.price),
          image: product.image,
          quantity: 1
        })
      }

      toast.success('Added to your cart')
      navigate('/usersportal/carts')
    } catch {
      toast.error('Unable to add this product to your cart')
    } finally {
      setAdding(false)
    }
  }

  if (loading) {
    return <main className="add-cart-page"><p className="cart-message">Loading product...</p></main>
  }

  if (!product) {
    return (
      <main className="add-cart-page">
        <section className="cart-empty">
          <h1>Product not found</h1>
          <Link className="cart-primary-button" to="/usersportal/products">
            Back to products
          </Link>
        </section>
      </main>
    )
  }

  return (
    <main className="add-cart-page">
      <section className="add-cart-card">
        <div className="add-cart-image">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="add-cart-details">
          <p className="cart-eyebrow">READY TO ADD</p>
          <h1>{product.title}</h1>
          <p className="add-cart-price">{formatPrice(product.price)}</p>
          <div className="add-cart-actions">
            <button
              className="cart-primary-button"
              type="button"
              disabled={adding}
              onClick={addToCart}
            >
              {adding ? 'Adding...' : 'Add to cart'}
            </button>
            <Link className="cart-continue-link" to="/usersportal/products">
              Keep shopping
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}

export default AddCarts
