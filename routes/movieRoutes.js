import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { getMovies } from '../controllers/movieController.js';
// import {
//     getMovies,
//     getMovieById,
//     createMovie,
//     updateMovie,
//     deleteMovie
// } from '../controllers/movieController.js';

const router = express.Router();

router.use(protect);

router.route('/')
    .get(getMovies)

export default router;