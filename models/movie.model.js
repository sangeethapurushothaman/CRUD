const mongoose = require("mongoose");

//create schema
const movieSchema = new mongoose.Schema({
    title: String,
    description: String,
});

//create model
const Movie = mongoose.model('Movie', movieSchema);
module.exports = Movie;