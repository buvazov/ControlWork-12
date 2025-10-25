import {useNavigate, useParams} from "react-router-dom";
import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {selectCurrentRecipe, selectRecipesLoading} from "../../features/recipes/recipesSlice.ts";
import {selectUser} from "../../features/user/usersSlice.ts";
import {useEffect} from "react";
import {deleteRecipe, fetchRecipeById} from "../../features/recipes/recipesThunk.ts";
import {fetchComments} from "../../features/comments/commentsThunk.ts";
import {Box, Button, Card, CardMedia, CircularProgress, Container, Stack, Typography} from "@mui/material";

const RecipesPage = () => {
    const {id} = useParams();
    const dispatch = useAppDispatch();
    const recipe = useAppSelector(selectCurrentRecipe);
    const loading = useAppSelector(selectRecipesLoading);
    const navigate = useNavigate();
    const user = useAppSelector(selectUser);

    useEffect(() => {
        if (id) {
            dispatch(fetchRecipeById(id));
            dispatch(fetchComments(id));
        }
    }, [dispatch, id]);

    const handleDelete = async () => {
        if (!id) return;
        await dispatch(deleteRecipe(id));
        navigate(user ? `/users/${user._id}` : "/");
    }

    if (loading || !recipe) return
    <Box sx={{display: "flex", justifyContent: "center", mt: 4}}>
        <CircularProgress/>
    </Box>

    const isOwner = user && recipe.user._id === user._id;

    return (
        <Container sx={{mt: 3}}>
            <Box sx={{mt: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2}}>
                <Card sx={{width: "100%", maxWidth: 700}}>
                    <CardMedia component="img" height="400" image={recipe.image} alt={recipe.title}/>
                </Card>
                <Typography variant="h4">{recipe.title}</Typography>

                <Stack direction="row" spacing={2} alignItems="center">
                    <Typography>{recipe.user.displayName}</Typography>
                    {isOwner && (
                        <Button color="error" variant="contained" onClick={handleDelete}>
                            Delete recipe
                        </Button>
                    )}
                </Stack>

                <Box sx={{ maxWidth: 700, mt: 2 }}>
                    <Typography variant="h6">Recipe:</Typography>
                    <Typography>{recipe.recipe}</Typography>
                </Box>

                //commentBlock
            </Box>
        </Container>

    );
};

export default RecipesPage;