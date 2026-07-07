import Student from "../models/Student.js";

export function createStudent(req,res){
    const newStudent = new Student({
        name:req.body.name,
        age:req.body.age,
        city:req.body.city
    })

     newStudent.save().then(
        ()=>{
            res.json({
                    massage :"Student has been created"
            })
        }
     )
}

export function getStudents(req,res){
    Student.find().then(
            (Student)=>{
                res.json(Student);
            }
    )
}