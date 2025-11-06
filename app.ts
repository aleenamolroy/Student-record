import express from 'express'
import type{Request,Response} from "express"
import mongoose from 'mongoose'
import student from './Routers/student.ts'
const app=express()
const port=3000
app.use(express.json())
mongoose.connect('mongodb://127.0.0.1:27017/studentRecord')
.then(()=>{console.log("Mongodb connected")})
.catch(()=>{console.log("Error to connect.");})
app.use('/student',student)
app.listen(port,()=>{console.log(`server running http://localhost:${port}`)})