const express = require('express')
const mongoose =require('mongoose')
const cors = require('cors')
const dotenv  = require('dotenv')
const TodoModel = require('./Models/Todo')

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB Atlas"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

app.get('/get',(req,res)=>{
    TodoModel.find()
    .then(result => res.json(result))
    .catch(err => res.json(err))
})
app.post('/add', async (req, res) => {
    try {
        const { task } = req.body;
        console.log(task)
         const result = await TodoModel.create({ task });
         res.json(result);  // success response
    } catch (err) {
        console.error("Error saving task:", err);
        res.status(500).json({ error: "Failed to save task" });
    }
});

app.listen(3001,()=>{
    console.log("Server is Running")
})