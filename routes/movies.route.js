const express = require('express');

const router = express.Router();


//CRUD functionality


//c - for Creating

router.post('/',(req,res)=>{
res.send("Movie created successfully");
})

//R - for Reading

router.get('/',(req,res)=>{
res.send("All movies data");
})

//U - for updating

router.put('/:id',(res,req)=>{
res.send("Movie updated successfully");
})

//D - for deleting

router.delete('/:id',(res,req)=>{
res.send("Movie deleted successfully");
})

//exporting the router to use in server.js
module.exports = router;
