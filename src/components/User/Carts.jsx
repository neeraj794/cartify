import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { toast } from 'react-toastify'

const API_URL = 'http://localhost:4000'
const DOLLAR_TO_INR = 92.65

const formatPrice = (price) => `₹${Math.floor(Number(price) * DOLLAR_TO_INR).toFixed(2)}`

const Carts = () => {
  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [busyItemId, setBusyItemId] = useState(null)

  useEffect(() => {
    let isMounted = true

    const fetchCart = async () => {
      try {
        const response = await axios.get(`${API_URL}/carts`)
        if (isMounted) {
          setCartItems(response.data)
        }
      } catch {
        if (isMounted) {
          toast.error('Unable to load your cart')
        }
      } finally {
        if (isMounted) {
          setLoading(false)
        }
      }
    }

    fetchCart()
    return () => {
      isMounted = false
    }
  }, [])

  const updateQuantity = async (item, change) => {
    const quantity = Math.max(1, Number(item.quantity || 1) + change)
    if (quantity === Number(item.quantity || 1)) {
      return
    }

    setBusyItemId(item.id)
    try {
      const response = await axios.patch(`${API_URL}/carts/${item.id}`, { quantity })
      setCartItems((items) => items.map((cartItem) => (
        cartItem.id === item.id ? response.data : cartItem
      )))
    } catch {
      toast.error('Unable to update item quantity')
    } finally {
      setBusyItemId(null)
    }
  }

  const removeItem = async (itemId) => {
    setBusyItemId(itemId)
    try {
      await axios.delete(`${API_URL}/carts/${itemId}`)
      setCartItems((items) => items.filter((item) => item.id !== itemId))
      toast.success('Item removed from cart')
    } catch {
      toast.error('Unable to remove item from cart')
    } finally {
      setBusyItemId(null)
    }
  }

  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.quantity || 1),
    0
  )

  if (loading) {
    return <main className="cart-page"><p className="cart-message">Loading your cart...</p></main>
  }

  return (
    <main className="cart-page">
      <header className="cart-header">
        <div>
          <p className="cart-eyebrow">YOUR CART</p>
          <h1>Shopping cart</h1>
        </div>
        <Link className="cart-continue-link" to="/usersportal/products">
          Continue shopping
        </Link>
      </header>

      {cartItems.length === 0 ? (
        <section className="cart-empty">
          <h2>Your cart is empty</h2>
          <p>Find something you love and it will appear here.</p>
          <Link className="cart-primary-button" to="/usersportal/products">
            Explore products
          </Link>
        </section>
      ) : (
        <div className="cart-layout">
          <section className="cart-items" aria-label="Items in your cart">
            {cartItems.map((item) => (
              <article className="cart-item" key={item.id}>
                <div className="cart-item-image">
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="cart-item-details">
                  <h2>{item.title}</h2>
                  <p>{formatPrice(item.price)} each</p>
                </div>
                <div className="cart-quantity" aria-label={`Quantity for ${item.title}`}>
                  <button
                    type="button"
                    aria-label={`Decrease quantity of ${item.title}`}
                    disabled={busyItemId === item.id || Number(item.quantity || 1) <= 1}
                    onClick={() => updateQuantity(item, -1)}
                  >
                    −
                  </button>
                  <span>{item.quantity || 1}</span>
                  <button
                    type="button"
                    aria-label={`Increase quantity of ${item.title}`}
                    disabled={busyItemId === item.id}
                    onClick={() => updateQuantity(item, 1)}
                  >
                    +
                  </button>
                </div>
                <strong className="cart-item-total">
                  {formatPrice(Number(item.price) * Number(item.quantity || 1))}
                </strong>
                <button
                  className="cart-remove-button"
                  type="button"
                  disabled={busyItemId === item.id}
                  onClick={() => removeItem(item.id)}
                >
                  Remove
                </button>
              </article>
            ))}
          </section>

          <aside className="cart-summary">
            <h2>Order summary</h2>
            <div className="cart-summary-row">
              <span>Subtotal</span>
              <strong>{formatPrice(total)}</strong>
            </div>
            <p>Shipping and taxes are calculated at checkout.</p>
            <button
              className="cart-primary-button"
              type="button"
              onClick={() => toast.info('Checkout is not available yet')}
            >
              Proceed to checkout
            </button>
          </aside>
        </div>
      )}
    </main>
  )
}

export default Carts
