const express = require('express');
const { createMovie, getAllMovies, updateMovie, deleteMovie } = require('../controllers/movies.controller.js');
const router = express.Router();


//CRUD functionality


//c - for Creating

router.post('/',createMovie);

//R - for Reading

router.get('/',getAllMovies);

//U - for updating

router.put('/:id',updateMovie);

//D - for deleting

router.delete('/:id',deleteMovie);

//exporting the router to use in server.js
module.exports = router;
