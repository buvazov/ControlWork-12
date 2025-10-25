import AppToolbar from "./components/UI/Toolbar.tsx";
import {Container} from "@mui/material";
import {Route, Routes} from "react-router-dom";
import RecipesList from "./components/recipes/RecipesList.tsx";
import RecipesPage from "./components/recipes/RecipesPage.tsx";
import UserRecipes from "./components/recipes/UserRecipes.tsx";
import ProtectedRoute from "./components/UI/ProtectedRoute.tsx";
import AddRecipeForm from "./components/recipes/AddRecipeForm.tsx";
import Register from "./features/user/Register.tsx";
import Login from "./features/user/Login.tsx";

const App = () => (
    <>
        <header>
            <AppToolbar/>
        </header>
        <Container sx={{mt: 4}}>
            <Routes>
                <Route path="/" element={<RecipesList/>} />
                <Route path="/recipes/:id" element={<RecipesPage/>} />
                <Route path="/users/:id" element={<UserRecipes/>} />
                <Route path="/add-recipe" element={
                    <ProtectedRoute>
                        <AddRecipeForm/>
                    </ProtectedRoute>
                }/>
                <Route path="/login" element={<Login/>} />
                <Route path="/register" element={<Register/>} />
                <Route path="*" element={<h1>Not found</h1>} />
            </Routes>
        </Container>
    </>

)
;

export default App
