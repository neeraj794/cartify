import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router'
import DeleteIcon from '@mui/icons-material/Delete';
import { toast } from 'react-toastify';

const Users = () => {
    const navigate = useNavigate()
    const [users, setUsersData] = useState([])
    let fetchUsers = async () => {
        try {
            let response = await axios.get('http://localhost:4000/users')
            setUsersData(Array.isArray(response.data) ? response.data : [])
        } catch (error) {
            toast.error('Unable to load users')
            setUsersData([])
        }
    }
    useEffect(() => {
        fetchUsers()
    }, [])
    let handleDelete = async (id, fname) => {
        let shouldDelete = window.confirm(`Do you want to delete ${fname}?`)
        if (shouldDelete) {
            try {
                await axios.delete(`http://localhost:4000/users/${id}`)
                toast.success(`${fname} is deleted`)
                await fetchUsers()
            } catch (error) {
                toast.error(`Unable to delete ${fname}`)
            }
        } else {
            toast.info(`Deletion cancelled`)
        }
    }
    return (
        <>
            <div className="users">
                <div className="head">
                    <h1>Users</h1>
                    <button onClick={() => navigate('/adminportal/addusers')}>Add Users</button>
                </div>
            </div>
            <div className="display-users">
                {users.length !== 0 ? <table>
                    <thead>
                        <tr>
                            <th>SI No</th>
                            <th>User Name</th>
                            <th>phone</th>
                            <th>email</th>
                            <th>Place</th>
                            <th>password</th>
                            <th>date of birth</th>
                            <th>Age</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((elem, index) => {
                            let { id, firstname, surname, phone, email, password, dob, place } = elem
                            return (
                                <tr key={id ?? index}>
                                    <th>{index + 1}</th>
                                    <td>{firstname} {surname}</td>
                                    <td>{phone}</td>
                                    <td>{email}</td>
                                    <td>{place}</td>
                                    <td onClick={() => alert(password)}>******</td>
                                    <td>{dob}</td>
                                    <td>{dob ? new Date().getFullYear() - dob.slice(0, 4) : ''}</td>
                                    <td>
                                        <DeleteIcon className='dlt' onClick={() => handleDelete(id, firstname)} />
                                    </td>
                                </tr>
                            )
                        })}
                    </tbody>
                </table> : <h3>No Users Found</h3>}
            </div>
        </>
    )
}

export default Users
