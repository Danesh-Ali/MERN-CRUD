import { useState } from "react"
import { getUsers, createUser, deleteUsers, updateUsersApi } from "../api/users"
import { useEffect } from "react";


export function useUsers() {
    const [users, setUsers] = useState([])
    const [editingUser, setEditingUser] = useState(null);



    const fetchUsers = async () => {
        const res = await getUsers()
        setUsers(res.data.users)
    }

    useEffect(() => {
        fetchUsers()
    }, [])

    const addUser = async (data) => {
        const res = await createUser(data)
        setUsers((prev) => [...prev, res.data.user])

    }

    const updateUser = async (id, data) => {
        await updateUsersApi(id, data)

        // setUsers((prev) => prev.map((user) => user._id === id ? res.data.data : user))
        setUsers((prev) => prev.map((user) => user._id === id ? { ...user, ...data } : user))
    }

    const deleteUser = async (id) => {
        await deleteUsers(id)
        setUsers((prev) => prev.filter((user) => user._id !== id))
    }

    return {
        users,
        fetchUsers,
        addUser,
        updateUser,
        deleteUser,
        editingUser,
        setEditingUser,
    }


}
