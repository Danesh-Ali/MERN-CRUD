import { API } from "./client";


export const getUsers = ()=>{
    return API.get("/users")
}

export const createUser = (createUserData)=>{
    return API.post("/create/users", createUserData)
}


export const deleteUsers = (id) =>{
    return API.delete(`/delete/users/${id}`)
}

export const updateUsersApi = (id, updateData) =>{
    return API.put(`/update/users/${id}`, updateData)
}

