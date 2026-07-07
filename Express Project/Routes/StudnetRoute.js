import express from "express"
import { createStudent,getStudents } from "../Controllers/StudentController.js"
import Student from "../models/Student.js"


const StudnetRoute = express.Router();
StudnetRoute.get("/",getStudents);
StudnetRoute.post("/",createStudent);



export default StudnetRoute;