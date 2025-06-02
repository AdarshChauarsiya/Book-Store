const express= require("express");
const { registeruser, loginuser } = require("../controller/authController");



const router=express.Router();

router.get('/register', (req, res) => {
    res.render('register'); // This will render the register.ejs file
});

router.get('/login', (req, res) => {
    res.render('login'); // This will render the login.ejs file
});
// routes/auth.js or wherever your routes are defined
router.get('/logout', (req, res) => {
  res.clearCookie('token'); // This removes the JWT token cookie
  res.redirect('/');   // Redirect to login or home page
});


router.post("/register",registeruser);
router.post("/login",loginuser)

module.exports = router;