import {useNavigate, useParams} from "react-router-dom";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {selectRecipes, selectRecipesLoading} from "../../features/recipes/recipesSlice.ts";
import {selectUser} from "../../features/user/usersSlice.ts";
import {useEffect} from "react";
import {deleteRecipe, fetchUserRecipes} from "../../features/recipes/recipesThunk.ts";
import {Box, Button, Card, CircularProgress, Stack, Typography} from "@mui/material";

const UserRecipes = () => {
    const {id} = useParams();
    const dispatch = useAppDispatch();
    const recipes = useAppSelector(selectRecipes);
    const currentUser = useAppSelector(selectUser);
    const loading = useAppSelector(selectRecipesLoading);
    const navigate = useNavigate();

    useEffect(() => {
        if (id) dispatch(fetchUserRecipes(id));
    }, [dispatch, id]);

    const isOwner = currentUser && id === currentUser._id;

    if (loading) return
    <Box sx={{display: "flex", justifyContent: "center", mt: 4}}>
        <CircularProgress/>
    </Box>


    return (
        <Box sx={{ mt: 3 }}>
            <Typography variant="h4" textAlign="center" mb={2}>
                {isOwner ? "My recipes" : "Users recipes"}
            </Typography>

            {isOwner && <Button variant="contained" sx={{mb: 2}} onClick={() => navigate("/add-recipe")}>Add new recipe</Button>}

            <Stack direction="row" flexWrap="wrap" gap={2}>
                {recipes.map((recipe) => (
                    <Card key={recipe._id} sx={{width: 260}} onClick={() => navigate(`/recipes/${recipe._id}`)}>
                        <Typography variant="subtitle1">{recipe.title}</Typography>
                        {isOwner && <Button color="error" onClick={(e) => {e.stopPropagation(); dispatch(deleteRecipe(recipe._id))}}>Delete</Button>}
                    </Card>
                ))}
            </Stack>
        </Box>
    );
};

export default UserRecipes;