import mongoose from "mongoose";

const Schema = mongoose.Schema;

const CommentSchema = new Schema({
    recipe: {
        type: Schema.Types.ObjectId,
        ref: "Recipe",
        required: true
    },
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    text: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
});

export default mongoose.model("Comment", CommentSchema);