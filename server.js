const express = require('express');
const app = express();
const mongoose = require('mongoose');
const cors = require('cors');
const postRoutes = require('./routes/postRoutes');
const getRoutes = require('./routes/getRoutes');

//middleware
app.use(cors());
app.use(express.json());

//routes
const postRoute = require('./routes/postRoutes');
app.use('/api', postRoute);


mongoose.connect('mongodb://localhost:27017/crudDB')
.then(()=>{
    console.log("DB Connected");
    
}).catch((err)=>{
console.log(err);

})
app.listen(5000,()=>{
    console.log("Server running on port:5000");
    
})