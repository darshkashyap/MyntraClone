const express = require('express');
const {z}= require('zod');
const mongoose = require('mongoose');
const cors= require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
require('dotenv').config();
const { User,Item } = require('./model');
const app = express();


//Middleware
app.use(cors({
  origin: 'http://localhost:3001',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
app.use(express.json());

//JWT AUTHENTICATION
const checkuserlogin=function(req,res,next){
    const token=req.headers.authorization?.split(' ')[1];
    if(!token){
        return res.status(401).json({message:'Unauthorized'});
    }
    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET);
        req.user=decoded;
        next();
    }   
    catch(err){
        return res.status(403).json({message:'Invalid Token '});
    }
};
//ZOD SCHEMAS
const userSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(6)
});

//Routes
app.get('/', (req, res) => {
  res.send("Hello world");
});
//Creates New User
app.post('/signup', async (req, res) => {
  const { username, password } = req.body;
  const existingUser = await User.findOne({ username });
  if (existingUser) {
    return res.status(400).send("Username already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = new User({ username, password: hashedPassword });
  await user.save();
  res.json({ msg: "User created successfully" });
});
//Logs in Existing User
app.post('/signin', async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.status(401).send("Invalid credentials");

  const validPassword = await bcrypt.compare(password, user.password);
  if (!validPassword) return res.status(401).send("Invalid credentials");

  const token = jwt.sign({ userId:user._id , username: user.username }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ message: "Login successful", token });
});

//CRUD routes
//Create New Item
app.post('/items',checkuserlogin,async(req,res)=>{
  try{
    const { name, quantity } = req.body;
    const newItem = new Item({ name, quantity, userId: req.user.userId });
    await newItem.save();
    res.status(201).json(newItem);
  }catch(err){
    res.status(500).json({ message: 'Server Error' });
  }
})
//Search through all the items
app.get('/items/:id', checkuserlogin, async (req, res) => {
  try {
    const item = await Item.findOne({ _id: req.params.id, userId: req.user.userId,});
    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});
//Update Items
app.put('/items/:id', checkuserlogin, async (req, res) => {
  try{
    const {name,quantity}=req.body;
    const item =await Item.findOneAndUpdate({_id:req.params.id,userId:req.user.userId},{name,quantity,isPurchased},{new:true});
    if(!item){
      return res.status(404).json({message:'Item not found'});
    }
    res.json(item);
  }catch(err){
    res.status(500).json({ message: 'Server Error' });
  }
});
//Delete Items
app.delete("/items/:id", checkuserlogin, async (req, res) => {
  try {
    const item = await Item.findOneAndDelete({ _id: req.params.id,userId: req.user.userId,});
    if (!item) {
      return res.status(404).json({ message: "Item not found" });
    }

    res.json({ message: "Item deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
});
//Check Running
const PORT=process.env.PORT || 3000;
app.listen(PORT,()=>{
  console.log(`Server running on port ${PORT}`);
});