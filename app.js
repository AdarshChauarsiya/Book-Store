const express = require('express');
require('dotenv').config();
const connectDB = require("./backend/utils/db");
const path = require('path');
const cookieParser = require("cookie-parser");
const bookRoute=require("./backend/routes/bookRoute");
const authRoute=require("./backend/routes/authRoute");
connectDB(); // actually call the function to connect




const app = express();
app.use(cookieParser());
app.set('view engine', 'ejs');

app.get('/',(req,res)=>{
  res.render('home');
});

app.set('views', path.join(__dirname, 'backend', 'views')); // ✅ specify the views folder
app.use(express.json()); // <- this is important to parse JSON request bodies
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

app.use('/book',bookRoute);
app.use('/auth',authRoute);
app.use(authRoute);//for logout

app.get('/home', (req, res) => {
  res.render('welcome'); // Assuming you have a homepage.ejs
});

const port = process.env.PORT;
app.listen(port, () => {
  console.log(`Server is running on port http://localhost:${port}`);
});