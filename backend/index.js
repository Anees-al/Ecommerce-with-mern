import path from 'path'
import express from 'express'
import cookieParser from 'cookie-parser'
import dotenv from 'dotenv'
import userRoutes from './routes/userRoute.js'


import { connectDb } from './config/db.js'


dotenv.config()
const Port=process.env.PORT ||5000
connectDb()



const app=express();


app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use(cookieParser());

  app.use('/api/users',userRoutes)

app.listen(Port,()=>{
    console.log(`server connect the port ${Port}`)
})
