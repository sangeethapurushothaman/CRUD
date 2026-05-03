const getAllMovies = (req,res)=>{
res.send("All movies data");
}

const createMovie = (req,res)=>{
res.send("Movie created successfully");
}

const updateMovie = (req,res)=>{
res.send("Movie updated successfully");
}

const deleteMovie = (req,res)=>{
res.send("Movie deleted successfully");
}

module.exports = {
    getAllMovies, 
    createMovie, 
    updateMovie, 
    deleteMovie
};