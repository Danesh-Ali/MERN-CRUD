import express from "express"
import { createUsers, deleteUsers, getUsers, updateUsers } from "../controller/user.controller.js"


const router = express.Router()



router.get("/users", getUsers)


router.post("/create/users", createUsers)

router.put("/update/users/:id", updateUsers)

router.delete("/delete/users/:id", deleteUsers)

export default router
