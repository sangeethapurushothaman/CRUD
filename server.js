const express =require('express')
const app = express()

app.get('/',(req,res)=>{
    res.send("Hello World")
})

//CRUD functionality


//c - for Creating

app.post('/movies',(req,res)=>{

})

//R - for Reading

app.get('/movies',(req,res)=>{

})

//U - for updating

app.put('/movies/:id',(res,req)=>{

})

//D - for deleting

app.delete('/movies/:id',(res,req)=>{

})

app.listen(5000,()=>{
    console.log("server running on port http://localhost:5000");
    
})