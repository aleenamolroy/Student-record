import { Router } from "express";
import { studentcontroller } from "../Controllers/studentController.ts";
const router=Router()
router.post('/addstudent',studentcontroller.addStudent)
router.get('/viewstudent',studentcontroller.Viwestudents)
router.put('/updatestudent/:id',studentcontroller.updatestudent)
router.delete('/deletestudent/:id',studentcontroller.Deletestudent)
export default router