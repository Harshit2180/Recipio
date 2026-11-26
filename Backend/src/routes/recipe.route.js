import express from 'express'
import { deleteFavouriteRecipe, favouriteRecipe, getFavouriteRecipe } from '../controllers/recipe.controller.js';

const router = express.Router()

router.route("/").post(favouriteRecipe);
router.route("/:userId").get(getFavouriteRecipe);
router.route("/:userId/:recipeId").delete(deleteFavouriteRecipe);

export default router;