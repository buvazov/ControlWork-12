import express from "express";
import Recipe from "../models/Recipe";
import Comment from "../models/Comment";

const recipeRouter = express.Router();

recipeRouter.get("/", async (req, res, next) => {
    try {
        const recipes = await Recipe.find()
            .sort({ createdAt: -1 })
            .populate("user", "displayName avatar username");
        res.send(recipes);
    } catch (e) {
        next(e);
    }
});

recipeRouter.get("/:id", async (req, res, next) => {
    try {
        const recipe = await Recipe.findById(req.params.id)
            .populate("user", "displayName avatar username");

        if (!recipe) {
            return res.status(404).send("No recipe found");
        }

        const comments = await Comment.find({recipe: recipe._id})
            .populate("user", "displayName avatar username")
            .sort({ createdAt: -1 });

        res.send({...recipe.toObject(), comments});
    } catch (e) {
        next(e);
    }
});

recipeRouter.get("/user/:userId", async (req, res, next) => {
    try {
        const recipes = await Recipe.find({user: req.params.userId})
            .sort({ createdAt: -1 })
            .populate("user", "displayName avatar username");
        res.send(recipes);
    } catch (e) {
        next(e);
    }
});

