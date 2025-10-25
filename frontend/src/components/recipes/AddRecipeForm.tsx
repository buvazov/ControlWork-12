import {selectUser} from "../../features/user/usersSlice.ts";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {useNavigate} from "react-router-dom";
import {type ChangeEvent, type FormEvent, useState} from "react";
import {createRecipe} from "../../features/recipes/recipesThunk.ts";
import { Box, Button, TextField, Typography } from "@mui/material";


const AddRecipeForm = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const user = useAppSelector(selectUser);
    const [formData, setFormData] = useState({
        title: "",
        recipe: "",
        image: null as File | null,
    });

    const [errors,setErrors] = useState<Partial<{
        title: string;
        recipe: string;
        image: string
    }>>({});

    const validate = () => {
        const error: typeof errors = {};
        if (!formData.title.trim()) error.title = "Title is required";
        if (!formData.recipe.trim()) error.recipe = "Recipe is required";
        if (!formData.image) error.image = "Image is required";
        setErrors(error);
        return Object.keys(error).length === 0;
    };

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        setFormData((prev) => ({ ...prev, image: file }));
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!user) return;

        if (!validate()) return;

        const fd = new FormData();
        fd.append("title", formData.title);
        fd.append("recipe", formData.recipe);
        if (formData.image) fd.append("image", formData.image);

        await dispatch(createRecipe(fd)).unwrap();
        navigate(`/users/${user._id}`);
    };

    return (
        <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
                maxWidth: 600,
                mx: "auto",
                mt: 3,
                display: "flex",
                flexDirection: "column",
                gap: 2,
            }}
        >
            <Typography variant="h5">Add new recipe</Typography>
            <TextField
                label="Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                error={!errors?.title}
            />
            <TextField
                label="Recipe"
                name="recipe"
                multiline
                minRows={4}
                value={formData.recipe}
                onChange={handleChange}
                error={!errors?.recipe}
                helperText={errors?.recipe}
            />
            <Button variant="contained" component="label">
                Choose image
                <input type="file" hidden accept="image/*" onChange={handleFileChange} />
            </Button>
            {errors?.image && <Typography color="error">{errors?.image}</Typography>}
            <Button type="submit" variant="contained">
                Create recipe
            </Button>
        </Box>
    );
};

export default AddRecipeForm;