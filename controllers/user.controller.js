const User = require('../models/user.model.js');
const Joi = require("joi");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" })

const registerUser = async (req, res,next) => {

try {

    const {email, password, name} = req.body

        if(!name || !email || !password) return res.status(400).json({message:"All fields required"})
    
         const exists = await User.findOne({email})
    if(exists) return res.status(400).json({message:"User already exists"});

const salt = await bcrypt.genSalt(12);
const hashed = await bcrypt.hash(password, salt);

const user = new User({
const user = new User({
    name: name,
    email: email,
    password: hashed
});

await user.save();

return res.status(201).json({
    message: "User Registered Successfully"
  });

  const token = generateToken(user._id)
    res.status(201).json({ message:"User created", token, user:{id:user._id, name:user.name, email:user.email} });

} catch (error) {
    next(error);
}
};

const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid Credentials" });

  const token = generateToken(user._id)  
  return res.status(201).json({ message:"Login success", token, user:{id:user._id, name:user.name, email:user.email} })  // payload
  process.env.JWT_SECRET, // secret
  {expiresIn: '7d'}  // options

} catch (error) { res.status(500).json({message:err.message})};
next(error);
};

module.exports = {loginUser, registerUser};


