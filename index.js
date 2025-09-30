import express from "express";
import mongoose from "mongoose";


const app = express();

app.use(express.json());

const studentSchema = new mongoose.Schema({
    name:String,
    email:String,
    age:Number,
    isMarried:Boolean
})

const student = mongoose.model('student',studentSchema);

app.post('/students',(req,res) => {
    const reqBody = req.body;

    const saveData = new student(reqBody);
    saveData.save();

    res.json(reqBody);
})

app.listen(3000,() => {
    mongoose.connect('mongodb://localhost:27017/uki-demo')
    .then(() => console.log('db connected'))
    .catch(err => console.log(err));

    console.log('server is running on http://localcost:3000')
})

