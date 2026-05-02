const express = require ('express');
const app =express();

//importing the routes
const movieRoutes = require('./routes/movies.route')

app.get('/',(req,res)=>{
    res.json({msg: "Hello World"});
})

//middleware
app.use('/movies', movieRoutes);


app.listen(5000,()=>{
    console.log("server run on http://localhost:5000");
    
})