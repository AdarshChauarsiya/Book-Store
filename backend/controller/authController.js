const book=require('../models/booksModel');
const registerdata=require("../models/registeruser");

let globalId=0;

const registeruser=async (req,res)=>{
 try{
    // console.log(req.body);
    globalId++;
    const { name, email,password,phone,address,role} = req.body;
    if (!name || !phone || !password || !address || !email||!globalId) {
        return res.status(400).json({
            message: "Please provide all required details"
        })
    }
    // console.log(req.body);
    // console.log("----------------------",globalId);
    const newUser = new registerdata({ name, email,password,phone,address,role,id: globalId});
    const saveduser= await newUser.save();
    res.redirect('/login')
    res.status(201).json({
        message: "User Register created successfully",
        user:saveduser
    });
  }catch (error) {
        console.error("Error creating user:", error);
        res.status(500).json({ error: "Internal server error" });
  }
}

// const loginuser=async (req,res)=>{
//   try{
//       const { email,password } = req.body;
//       if (!email || !password) {
//           return res.status(400).json({
//               success: false,
//               message: "Invalid email or password",
//           });
//       }
//       // console.log(email);
//       const u = await registerdata.findOne({ email,password});
//       console.log(u);
//       if(!u){
//           return res.status(201).json({
//             message: "User not found register first",
//           });
//       }
//     //   console.log(u.password);
//     //   console.log(password);
//       if(u.password==password){
//             // return res.render('welcome');
//         //   return res.status(201).json({
//         //     message: "Login Successfullly",
//         //   });
      
//         // const sessionId = uuidv4();
//         // setUser(sessionId, u);
//         // res.cookie("uid", sessionId);
//         return res.render("welcome");
//       }

//     } catch (error) {
//         console.error("Error creating user:", error);
//         res.status(500).json({ error: "Internal server error" });
//     }
// }
const { generateToken } = require("../utils/jwt");

const loginuser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const u = await registerdata.findOne({ email, password });
    if (!u) {
      return res.status(400).json({ message: "User not found" });
    }

    const token = generateToken(u);
    res.cookie("token", token, { httpOnly: true });
     res.redirect('/home')
    // res.render("welcome"); // or wherever the user sees their books
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};


module.exports={registeruser,loginuser,globalId};