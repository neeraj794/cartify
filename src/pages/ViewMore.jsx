import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router'
import { toast } from 'react-toastify'

const ViewMore = () => {
  const locationobj = useLocation()
  let bool = locationobj.pathname.startsWith('/adminportal')
  let params = useParams()
  let paramId = params.id
  let [oneproduct, setOneProduct] = useState({})
  let fetchSingleProduct = async () => {
    let product_response = await axios.get(`http://localhost:4000/products/${paramId}`)
    setOneProduct(product_response.data)
  }
  useEffect(() => {
    fetchSingleProduct()
  }, [])
  let { id, title, price, description, category, image, rating } = oneproduct
  const navigate = useNavigate()
  let handleDelete = async () => {
    let bool = confirm('Do you want to Delete this product')
    if (bool) {
      await axios.delete(`http://localhost:4000/products/${paramId}`)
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
  
  let handleCart = (id) => {
navigate(`/usersportal/addcarts/${paramId}`)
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
          {bool ?  <button onClick={handleDelete}>DELETE</button> :  <button onClick={handleCart}>ADD TO CART</button>}
        </div>
      </div>
    </>
  )
}

export default ViewMore
