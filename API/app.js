const express = require("express");
const morgan = require('morgan');
const cors = require('cors');
const authRoute  = require('./routes/auth');
const postsRoute = require('./routes/postsRoute');
const { authenticaticateJWT } = require("./routes/authValidator");
const cookieParser = require("cookie-parser");


const app = express();
const port = 2345;
app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(morgan('dev'));
app.use(cookieParser());
app.use(cors({
    origin: 'http://localhost:5173',  // Replace with your frontend URL
    credentials: true
}));

app.use('/posts', postsRoute);
app.use('/auth',authRoute);

app.get('/isLoggedIn',authenticaticateJWT ,(req,res)=>{
    console.log("the request came here:");
   if(req.uid){
     res.statusMessage = "Cookie Exists";
     
     res.status(200).end();
   }else{
    res.statusMessage = "No Cookie Exist";
    res.status(400).end();
   }
});

app.listen(port, ()=>{
    console.log("Blog Post server on Port: 2345");
});
