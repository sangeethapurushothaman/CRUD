const express = require ('express');
const app =express();

//importing the routes
const movieRoutes = require('./routes/movies.route');

//importing the connectDB function to connect to MongoDB
const connectDB = require('./lib/db');


//connect DB
connectDB();

app.get('/',(req,res)=>{
    res.json({msg: "Hello World"});
})

//middleware
app.use('/movies', movieRoutes);


app.listen(5000,()=>{
    console.log("server run on http://localhost:5000");
    
})