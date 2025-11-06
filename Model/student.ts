import mongoose from "mongoose";
import { Schema } from "mongoose";
interface studentint{
    studentId:number,
    firstName:string,
    lastName:string,
    email:string,
    grade:number,
    contact:number,
    admissiondate:Date
}
const studentSchema=new Schema <studentint>({
    studentId:{type:Number,required:true,unique:true},
    firstName:{type:String,required:true},
    lastName:{type:String},
    email:{type:String,required:true},
    grade:{type:Number,required:true},
    contact:{type:Number,required:true},
    admissiondate:{type:Date,required:true}
})
const student=mongoose.model('student',studentSchema)
export default student