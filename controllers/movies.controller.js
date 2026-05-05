//get
const getAllMovies = (req,res)=>{
res.send("All movies data");
}

//post(create)
const createMovie = (req,res)=>{
console.log(req.body);
return res.json(req.body);

}


//update
const updateMovie = (req,res)=>{
res.send("Movie updated successfully");
}


//delete
const deleteMovie = (req,res)=>{
res.send("Movie deleted successfully");
}

module.exports = {
    getAllMovies, 
    createMovie, 
    updateMovie, 
    deleteMovie
};