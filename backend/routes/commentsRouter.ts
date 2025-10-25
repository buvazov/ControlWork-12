import express from "express";
import Comment from "../models/Comment";
import auth from "../middleware/auth";
import Recipe from "../models/Recipe";
import {RequestWithUser} from "../types";

const commentsRouter = express.Router();

commentsRouter.get('/recipes/:id/comments', async (req, res, next) => {
    try {
        const comments = await Comment.find({recipe: req.params.id})
            .populate("user", "displayName avatar username")
            .sort({ createdAt: -1 });
        res.send(comments);
    } catch (e) {
        next(e)
    }
});

commentsRouter.post("/recipes/:id/comments",auth, async (req, res, next) => {
    const request = req as RequestWithUser;

    try {
        const recipe = await Recipe.findById(request.params.id);
        if (!recipe) return res.status(404).send({error: "Recipe not found"});

        const {text} = req.body;
        if (!text) return res.status(400).send({error: "Text is required"});

        const comment = new Comment({
            recipe: recipe._id,
            text,
            user: request.user._id,
        });

        await comment.save();
        const populated = await comment.populate("user", "displayName avatar username");
        res.status(201).send(populated);
    } catch (e) {
        next(e)
    }
});

commentsRouter.delete("/comments/:id", auth, async (req, res, next) => {
    const request = req as RequestWithUser;

    try {
        const comment = await Comment.findById(request.params.id);
        if (!comment) return res.status(404).send({error: "Comment not found"});

        const recipe = await Recipe.findById(comment.recipe);
        if (!recipe) return res.status(404).send({error: "Recipe not found"});

        if (
            comment.user.toString() !== request.user._id.toString() &&
            recipe.user.toString() !== request.user._id.toString()
        ) {
            return res.status(403).send({error: "You cannot delete this comment"});
        }

        await Comment.deleteOne({_id: comment._id});
        res.send({message: "Comment deleted"});
    } catch (e) {
        next(e)
    }
});

export default commentsRouter;