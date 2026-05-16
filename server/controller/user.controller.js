import User from "../models/user.model.js";


const getUsers = async (req, res) => {
    const users = await User.find({})

    res.status(200).json({
        message: "User Fetched Succesfully",
        users: users
    })
}

const createUsers = async (req, res) => {
    const { name } = req.body

    const user = await User.create({ name: name })

    res.status(200).json({
        message: "User CReated SUccessfully",
        user: user
    })
}

const updateUsers = async (req, res) => {
    const { id } = req.params
    const { name } = req.body

    const data = await User.findByIdAndUpdate(id, { name }, { returnDocument: "after" })

    res.status(200).json({
        message: "User updated SUccessfully",
        data
    })
}

const deleteUsers = async (req, res) => {
    const { id } = req.params

    const data = await User.findByIdAndDelete(id)

    res.status(200).json({
        message: "User Deleted SUccessfully"
    })
}


export { getUsers, createUsers, updateUsers, deleteUsers }