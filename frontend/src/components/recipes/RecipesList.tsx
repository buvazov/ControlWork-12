import {useAppDispatch, useAppSelector} from "../../app/hooks.ts";
import {selectRecipes, selectRecipesLoading} from "../../features/recipes/recipesSlice.ts";
import {useNavigate} from "react-router-dom";
import {useEffect} from "react";
import {fetchRecipes} from "../../features/recipes/recipesThunk.ts";
import {Box, CircularProgress, Stack, Container, Typography, CardContent, CardActionArea, Card, CardMedia} from "@mui/material"

const RecipesList = () => {
    const dispatch = useAppDispatch();
    const recipes = useAppSelector(selectRecipes);
    const loading = useAppSelector(selectRecipesLoading);
    const navigate = useNavigate();

    useEffect(() => {
        dispatch(fetchRecipes());
    }, [dispatch]);

    if (loading) return
    <Box sx={{display: "flex", justifyContent: "center", mt: 4}}>
        <CircularProgress/>
    </Box>

    return (
        <Container sx={{mt: 3}}>
            <Stack
                direction="row"
                flexWrap="wrap"
                justifyContent="center"
                gap={3}
            >
                {recipes.map((recipe) => (
                    <Card
                        key={recipe._id}
                        sx={{
                            width: 280,
                            boxShadow: 3,
                            "&:hover": {boxShadow: 6, transform: "scale(1.02)"},
                        }}
                    >
                        <CardActionArea onClick={() => navigate(`/recipes/${recipe._id}`)}>
                            <CardMedia
                                component="img"
                                height="200"
                                image={recipe.image}
                                alt={recipe.title}
                            />
                            <CardContent>
                                <Typography
                                    variant="h6"
                                    component="div"
                                    sx={{textAlign: "center", fontWeight: 500}}
                                >
                                    {recipe.title}
                                </Typography>
                            </CardContent>
                        </CardActionArea>
                    </Card>
                ))}
            </Stack>
        </Container>
    );
};

export default RecipesList;