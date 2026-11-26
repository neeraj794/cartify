import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'

const AddProduct = () => {
    const navigate = useNavigate()
    let [formData, setFormData] = useState({
        title: "",
        price: 0,
        description: "",
        category: "",
        image: "",
        rating: {
            rate: 0,
            count: 0
        }
    })
    let handleInput = (e) => {
        let key = e.target.name
        let value = e.target.value
        if (key === 'rate' || key === 'count') {
            setFormData({
                ...formData,
                rating: {
                    ...formData.rating,
                    [key]: value
                }
            })
        } else {
            setFormData({
                ...formData,
                [key]: value
            })
        }
    }
    let handleSubmit = async (event) => {
        event.preventDefault()
        try {
            let newObject = {
                ...formData,
                price: Number(formData.price),
                rating: {
                    rate: Number(formData.rating.rate),
                    count: Number(formData.rating.count)
                }
            }
            await axios.post(`http://localhost:4000/products`, newObject)
            toast.success('Product is added')
            setFormData({
                title: "",
                price: 0,
                description: "",
                category: "",
                image: "",
                rating: {
                    rate: 0,
                    count: 0
                }
            });
            navigate('adminportal/product')
        } catch (error) {
            toast.error('Network Error : check api')
        } finally {
            console.log('Done...!')
        }
    }
    return (
        <div className="add-products">
            <div className="head">
                <div>
                    <h1>Add Product</h1>
                    <p>Share something new with your customers.</p>
                </div>
                <div className="close">
                    <button
                        type="button"
                        aria-label="Close add product form"
                        onClick={() => navigate('/adminportal/products')}
                    >
                        ×
                    </button>
                </div>
            </div>

            <div className="formbox">
                <form action="" onSubmit={handleSubmit}>
                    <label htmlFor="title">
                        Product title
                        <input
                            type="text"
                            placeholder="Enter product title"
                            id="title"
                            onChange={handleInput}
                            name='title'
                            value={formData.title}
                            required />
                    </label>
                    <label htmlFor="price">
                        Price
                        <input
                            type="number"
                            min="0"
                            step="0.01"
                            placeholder="Enter price"
                            id="price"
                            onChange={handleInput}
                            name='price'
                            value={formData.price}
                            required />
                    </label>
                    <label htmlFor="description">
                        Description
                        <textarea
                            name="description"
                            id="description"
                            placeholder="Tell customers about this product"
                            onChange={handleInput}
                            value={formData.description}
                            required
                        />
                    </label>
                    <label htmlFor="category">
                        Category
                        <select name="category" id="category" onChange={handleInput} value={formData.category} required>
                            <option value="">---Select a category---</option>
                            <option value="men's clothing">MENS</option>
                            <option value="jewelery">JEWELERY</option>
                            <option value="electronics">ELECTRONICS</option>
                            <option value="women's clothing">WOMENS</option>
                        </select>
                    </label>
                    <label htmlFor="image">
                        Image URL
                        <input
                            type="url"
                            placeholder="https://example.com/image.jpg"
                            id="image"
                            onChange={handleInput}
                            name='image'
                            value={formData.image}
                            required />
                    </label>
                    <label htmlFor="rate">
                        Rating
                        <input
                            type="number"
                            min="0"
                            max="5"
                            step="0.1"
                            placeholder="e.g. 4.5"
                            id="rate"
                            onChange={handleInput}
                            name='rate'
                            value={formData.rating.rate}
                            required />
                    </label>
                    <label htmlFor="count">
                        Stock count
                        <input
                            type="number"
                            min="0"
                            step="1"
                            placeholder="Enter quantity"
                            id="count"
                            onChange={handleInput}
                            name='count'
                            value={formData.rating.count}
                            required />
                    </label>
                    <button>Add Product</button>
                </form>
            </div>
        </div>
    )
}

export default AddProduct
