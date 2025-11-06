import type{ Request,Response } from "express";
import student from "../Model/student.ts";

export class studentcontroller{
    static async addStudent(req:Request,res:Response){
        try{
            const {studentId,firstName,lastName,email,grade,contact,admissiondate}=req.body
            const data=new student({studentId,firstName,lastName,email,grade,contact,admissiondate})
            if(!data){
                return res.status(404).json({Message:"Student Not Inserted"})
            }
            await data.save()
            return res.status(200).json({message:'Student added successfully',student:data})
        }
        catch(err){
            console.log(err)
            return res.status(500).json({message:'Internal server error'})
        }
    }
    static async Viwestudents(req:Request,res:Response){
        try{
            const findstudent= await student.find()
            if(!findstudent){
                return res.status(404).json({Message:'student not found'})
            }
            return res.status(200).json({findstudent})
        }catch(err){
            console.log(err)
            return res.status(500).json({message:'internal server error'})
        }
    }
    static async updatestudent(req:Request,res:Response){
        try{
            const {id}=req.params
            const {studentId,firstName,lastName,email,grade,contact,admissiondate}=req.body
            const Updatestudent=await student.findByIdAndUpdate(id,{studentId,firstName,lastName,email,grade,contact,admissiondate})
            if(!Updatestudent){
                return res.status(404).json({message:'student not found'})
            }
            await Updatestudent?.save()
            return res.status(200).json({message:'Successfully updated',Updatestudent})
        }catch(err){
            console.log(err)
            return res.status(500).json({message:"internal server error"})
        }
    }
    static async Deletestudent(req:Request,res:Response){
        try{
            const {id}=req.params
            const deletestudent=await student.findByIdAndDelete(id)
            if(!deletestudent) return res.status(404).json({message:'Student not found'})
            return res.status(200).json({message:'Student deleted',deletestudent})
        }
        catch(err){
            console.log(err)
            return res.status(500).json({message:'internal server error'})
        }
    }
}