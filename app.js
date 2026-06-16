import express from "express"
import dotenv from "dotenv"
import { contactRouter } from "./routes/contactForm.routes.js";
import { connectDB } from "./utils/db.js";


dotenv.config()
const PORT =process.env.PORT ;
const app = express()

await connectDB()

app.use(express.json())

app.use(contactRouter);

app.listen(PORT ,() =>{
  console.log(`server running on address http://localhost:${PORT}`)
})