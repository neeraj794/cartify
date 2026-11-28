import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useLocation, useNavigate } from 'react-router'

const Product = () => {
  let locaationobj = useLocation()
  let bool = locaationobj.pathname.startsWith('/adminportal')
  const [products, setProducts] = useState([])
  const [category, setCategory] = useState('All')
  const fetchapi = async () => {
    let response = await axios.get('http://localhost:4000/products')
    let data = await response.data
    setProducts(data)
  }
  useEffect(() => {
    fetchapi()
  }, [])

  const categories = [
    { label: 'All', value: 'All' },
    { label: "Men's Clothing", value: "men's clothing" },
    { label: 'Jewellery', value: 'jewelery' },
    { label: 'Electronics', value: 'electronics' },
    { label: "Women's Clothing", value: "women's clothing" },
  ]
  const filteredProducts =
    category === 'All'
      ? products
      : products.filter(
        (product) =>
          product.category?.toLowerCase() === category.toLowerCase()
      )

  const navigate = useNavigate()
  const handleViewmoreBtn = (id) => {
    if (bool) {
      navigate(`/adminportal/viewmore/${id}`)
    } else {
      navigate(`/usersportal/viewmore/${id}`)
    }
  }
  return (
    <>
      <div className="product">
        <div className="head">
          <h1>{category === 'All' ? 'All Products' : category}</h1>
          {bool && <button onClick={() => navigate('/adminportal/addproducts')}>
            Add Product
          </button>}
        </div>
        <div className="categories">
          {categories.map((item) => (
            <button
              type="button"
              key={item.value}
              className={category === item.value ? 'active' : ''}
              aria-pressed={category === item.value}
              onClick={() => setCategory(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div className="product-container">
        {filteredProducts.map((elem) => {
          let { id, title, category, price, rating, image } = elem
          return (
            <div className="card" key={id} onClick={() => handleViewmoreBtn(id)}>
              <div className="category">{category}</div>
              <div className="image-box">
                <img src={image} alt={title} />
              </div>
              <div className="title">{title}</div>
              <div className="box">
                <div className="rating">
                  <div className="rate">{rating.rate}</div>
                  <div className="count">{rating.count}</div>
                </div>
                <div className="price">{Math.floor(price * 92.65)}.00/-</div>
              </div>
              <div className="btn">
                <button onClick={() => handleViewmoreBtn(id)}>
                  View More
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </>
  )
}

export default Product
