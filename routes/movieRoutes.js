const router = require("express").Router();
const {
  addMovie,
  deleteMovie,
  updateMovie,
  getMovies,
} = require("../controllers/movieController");
const Movie = require("../models/movieModel");

// Add a Movie

router.post("/add-movie", addMovie);

// Get all the movies

router.get("/get-all-movies", getMovies);

// Update a movie
router.put("/update-movie", updateMovie);

router.delete("/delete-movie", deleteMovie);

module.exports = router;
