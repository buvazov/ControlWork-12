import express from "express";
import Recipe from "../models/Recipe";
import Comment from "../models/Comment";
import {imagesUpload} from "../multer";
import auth from "../middleware/auth";
import {RequestWithUser} from "../types";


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

recipeRouter.post("/", auth, imagesUpload.single("image"), async (req, res, next) => {
    const request = req as RequestWithUser;

    try {
        const { title, recipe } = request.body;

        if (!title || !recipe || !request.file) {
            return res.status(400).send({ error: "All fields are required" });
        }

        if (!request.user) {
            return res.status(401).send({ error: "Unauthorized" });
        }

        const newRecipe = new Recipe({
            user: request.user._id,
            title,
            recipe,
            image: "/images/" + request.file.filename,
        });

        await newRecipe.save();
        res.status(201).send(newRecipe);
    } catch (e) {
        next(e);
    }
});

recipeRouter.delete("/:id", auth, async (req, res, next) => {
    const request = req as RequestWithUser;

    try {
        const recipe = await Recipe.findById(request.params.id);

        if (!recipe) return res.status(404).send("No recipe found");
        if (recipe.user.toString() !== request.user._id.toString()) {
            return res.status(403).send("You can delete only your own recipes");
        }

        await Recipe.deleteOne({ _id: recipe._id });
        res.send({message: "Recipe deleted"});
    } catch (e) {
        next(e);
    }
});

export default recipeRouter;