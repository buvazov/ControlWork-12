import mongoose from "mongoose";
import config from "./config";
import User from "./models/Recipe";
import Recipe from "./models/User";
import Comment from "./models/Comment";
import { randomUUID } from "node:crypto";
import user from "./models/User";

const run = async () => {
    await mongoose.connect(config.db);
    const db = mongoose.connection;

    try {
        await db.dropCollection("users");
        await db.dropCollection("recipes");
        await db.dropCollection("comments");
    } catch {
        console.log("Collections not found, skipping drop...");
    }


    const [user1, user2, user3] = await User.create(
        {
            username: "Sasha",
            password: "Qwerty123",
            displayName: "Chef Master",
            token: randomUUID(),
            avatar: "fixtures/admin.jpg",
        },
        {
            username: "John",
            password: "123456",
            displayName: "John Cook",
            token: randomUUID(),
            avatar: "fixtures/john.jpg",
        },
        {
            username: "Alice",
            password: "123456",
            displayName: "Alice Baker",
            token: randomUUID(),
            avatar: "fixtures/alice.jpg",
        }
    );

    const [pasta, pancakes] = await Recipe.create(
        {
            user: user1._id,
            title: "Creamy Pasta Carbonara",
            recipe:
                "1. Boil pasta.\n2. Fry bacon.\n3. Mix eggs with cheese.\n4. Combine everything together with some pasta water.",
            image: "fixtures/pasta.jpg",
        },
        {
            user: user2._id,
            title: "Fluffy Pancakes",
            recipe:
                "1. Mix flour, milk, eggs, and sugar.\n2. Heat a pan.\n3. Pour batter and fry until golden.\n4. Serve with syrup.",
            image: "fixtures/pancakes.jpg",
        }
    );

    await Comment.create(
        {
            user: user2._id,
            recipe: pasta._id,
            text: "Looks delicious! Tried it and loved it",
        },
        {
            user: user1._id,
            recipe: pancakes._id,
            text: "My kids adored these pancakes. Perfect breakfast!",
        },
        {
            user: user3._id,
            recipe: pasta._id,
            text: "Classic recipe — good balance of ingredients!",
        }
    );

    console.log("Fixtures successfully loaded!");
    await db.close();
};

run().catch(console.error);