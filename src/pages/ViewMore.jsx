import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router'
import { toast } from 'react-toastify'

const API_URL = 'http://localhost:4000'

const ViewMore = () => {
  const locationobj = useLocation()
  let bool = locationobj.pathname.startsWith('/adminportal')
  let params = useParams()
  let paramId = params.id
  let [oneproduct, setOneProduct] = useState({})
  const [loading, setLoading] = useState(true)
  const [adding, setAdding] = useState(false)

  useEffect(() => {
    let isMounted = true

    const fetchSingleProduct = async () => {
      try {
        const response = await axios.get(`${API_URL}/products/${paramId}`)
        if (isMounted) {
          setOneProduct(response.data)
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

    fetchSingleProduct()
    return () => {
      isMounted = false
    }
  }, [paramId])

  let { title, price, description, category, image, rating } = oneproduct
  const navigate = useNavigate()
  let handleDelete = async () => {
    let bool = confirm('Do you want to Delete this product')
    if (bool) {
      await axios.delete(`${API_URL}/products/${paramId}`)
      toast.info('Product is deleted')
      navigate('/adminportal/products')
    } else {
      toast.warn('Product is not Deleted')
    }
  }
  let handleClose = () => {
    if (bool) {
      navigate('/adminportal/products')
    } else {
      navigate('/usersportal/products')
    }
  }

  const handleCart = async () => {
    if (!oneproduct.id) {
      return
    }

    setAdding(true)
    try {
      const response = await axios.get(`${API_URL}/carts`)
      const existingItem = response.data.find(
        (item) => String(item.productId) === String(oneproduct.id)
      )

      if (existingItem) {
        await axios.patch(`${API_URL}/carts/${existingItem.id}`, {
          quantity: Number(existingItem.quantity || 1) + 1
        })
      } else {
        await axios.post(`${API_URL}/carts`, {
          productId: String(oneproduct.id),
          title: oneproduct.title,
          price: Number(oneproduct.price),
          image: oneproduct.image,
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
    return <main className="viewmore"><p className="cart-message">Loading product...</p></main>
  }

  return (
    <>
      <div className="viewmore">
        <div className="card">
          <div className="close">
            <button onClick={handleClose}>❌</button>
          </div>
          <div className="left">
            <div className="category">{category}</div>
            <div className="image">
              <img src={image} alt="" />
            </div>
          </div>
          <div className="right">
            <div className="title">{title}</div>
            <div className="desc">{description}</div>
            <div className="box">
              <div className="rating">
                <div className="rate">{rating?.rate}</div>
                <div className="count">{rating?.count}</div>
              </div>
              <div className="price">{Math.floor(price * 92.65)}.00/-</div>
            </div>
          </div>
          {bool ? (
            <button onClick={handleDelete}>DELETE</button>
          ) : (
            <button type="button" disabled={adding} onClick={handleCart}>
              {adding ? 'ADDING...' : 'ADD TO CART'}
            </button>
          )}
        </div>
      </div>
    </>
  )
}

export default ViewMore
