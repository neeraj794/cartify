import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import { toast } from 'react-toastify'

const Userlogin = () => {
    const navigate = useNavigate()
    let [usersData, setUsersData] = useState([])
    useEffect(() => {
        let fetchUsers = async () => {
            try {
                let response = await axios.get('http://localhost:4000/users')
                setUsersData(response.data)
            } catch(error) {
                toast.error(`faoled to fetch ${error}`)
            } 
        }
        fetchUsers()
    }, [])
    // console.log(usersData)
    // todo collect email and password
    let AllUsersEmail = usersData.map(elem => elem.email)
    let AllUsersPassword = usersData.map(elem => elem.password)
    // console.log(AllUsersEmail)
    // console.log(AllUsersPassword)
    // to do collect user input
    let [formdata, setFormData] = useState({ email: "", password: "" })
    let handleInput = (e) => {
        setFormData({
            ...formdata,
            [e.target.name]: e.target.value
        })
    }
    let handleSubmit = (event) => {
        event.preventDefault()
        let { email, password } = formdata
        let emailIndex = AllUsersEmail.indexOf(email)
        if (emailIndex !== -1) {
            // toast.success('Valid email address')
            if (password === usersData[emailIndex].password) {
                toast.success('Login Success')
                navigate('/usersportal/')
                setFormData({ email: "", password: "" })
            } else {
                toast.error('invalid password')
            }
        } else {
            toast.error('Inavalid email Address')
        }
    }
    return (
        <>
            <form action="" onSubmit={handleSubmit}>
                <h2>User Login</h2>
                <input type="email" name="email" value={formdata.email} id="" placeholder='Enter user email' onChange={handleInput} />
                <input type="password" name="password" value={formdata.password} id="" placeholder='Enter user password' onChange={handleInput} />
                <button>USER LOGIN</button>
            </form>
        </>
    )
}

export default Userlogin
