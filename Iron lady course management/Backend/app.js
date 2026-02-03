const express=require('express');
const mongoose=require('mongoose')
const app=express();
const cors=require('cors')
const Course=require('./models/CourseSchema')

app.use(cors())
app.use(express.json())

mongoose.connect('mongodb://localhost:27017/ironlady_courses')
.then(()=>console.log("DB connected successfully!!"))
.catch(()=>{console.log("DB not connected")})

app.use((req,res,next)=>{
    console.log("Request reached Backend");
    next();
})

app.get('/courses',async(req,res)=>{
        const allcourses= await Course.find()

        res.json(allcourses)
})

app.post('/courses',async (req,res)=>{
   try{
     const {title, description, duration, level}=req.body;

    const newCourse= await new Course({title, description, duration, level})

    newCourse.save();

    res.json(newCourse)
   }catch(err)
   {
    res.status(500).json({err:"Not saved!!"})
   }
})

app.put('/courses/:id',async (req,res,next)=>{
    try{
        const {id}=req.params;
    const {title, description, duration, level}=req.body;

    const updatedCourse= await Course.findByIdAndUpdate(id,{title, description, duration, level},{new:true})

    res.json(updatedCourse);
    }
    catch(err)
    {
        next(err)
    }
})

app.delete('/courses/:id',async (req,res)=>{
   try{
     const {id}=req.params;
    const deletedcourse=await Course.findByIdAndDelete(id)
    res.json(deletedcourse)
   }catch(err)
   {
    res.status(500).json({err:"Course not deleted!"})
   }
})

app.use((err,req,res,next)=>{
    console.log("Error middleware executed!")
    res.status(500).json({message:err.message||"something went wrong"})
})


app.listen(3000,()=>{
    console.log("server is Listening!!")
})
