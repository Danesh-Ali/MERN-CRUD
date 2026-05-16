import express from "express";
import { connectDB } from "./config/db.js";
import User from "./models/user.model.js";
import usersRoute from "./routes/user.route.js"
import cors from "cors"

connectDB()

const port = process.env.PORT || 5000
const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true })); 


app.use("/api", usersRoute)




app.listen(port, () => {
    console.log("server is connected on port: ", port)
})