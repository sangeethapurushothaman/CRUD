const express = require ('express');
const app =express();

//importing the routes
const movieRoutes = require('./routes/movies.route');

//importing the connectDB function to connect to MongoDB
const connectDB = require('./lib/db');


//connect DB
connectDB();

//Data understanding middleware - Body parser MUST COME FIRST
app.use(express.json());//translter
//Data understanding middleware
app.use(express.urlencoded({ extended: true }));

//middleware
app.use('/movies', movieRoutes);//listener




app.get('/',(req,res)=>{
    res.json({msg: "Hello World"});
})



app.listen(5000,()=>{
    console.log("server run on http://localhost:5000");
    
})