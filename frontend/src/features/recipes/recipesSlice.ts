import type {Recipe} from "../../types";
import {createSlice} from "@reduxjs/toolkit";
import {createRecipe, deleteRecipe, fetchRecipeById, fetchRecipes, fetchUserRecipes} from "./recipesThunk.ts";

interface RecipesState {
    items: Recipe[];
    current: Recipe | null;
    loading: boolean;
    actionLoading: boolean;
}

const initialState: RecipesState = {
    items: [],
    current: null,
    loading: false,
    actionLoading: false,
};

const recipesSlice = createSlice({
    name: "recipes",
    initialState,
    reducers: {
        clearCurrent: (state) => {
            state.current = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchRecipes.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchRecipes.fulfilled, (state, {payload}) => {
                state.loading = false;
                state.items = payload;
            })
            .addCase(fetchRecipes.rejected, (state) => {
                state.loading = false;
            })

            .addCase(fetchRecipeById.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchRecipeById.fulfilled, (state, {payload}) => {
                state.loading = false;
                state.current = payload;
            })
            .addCase(fetchRecipeById.rejected, (state) => {
                state.loading = false;
            })

            .addCase(fetchUserRecipes.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchUserRecipes.fulfilled, (state, {payload}) => {
                state.loading = false;
                state.items = payload;
            })
            .addCase(fetchUserRecipes.rejected, (state) => {
                state.loading = false;
            })

            .addCase(createRecipe.pending, (state) => {
                state.actionLoading = true;
            })
            .addCase(createRecipe.fulfilled, (state) => {
                state.actionLoading = false;
            })
            .addCase(createRecipe.rejected, (state) => {
                state.actionLoading = false;
            })

            .addCase(deleteRecipe.pending, (state) => {
                state.actionLoading = true;
            })
            .addCase(deleteRecipe.fulfilled, (state) => {
                state.actionLoading = false;
            })
            .addCase(deleteRecipe.rejected, (state) => {
                state.actionLoading = false;
            })
    },
    selectors: {
        selectRecipes: (state) => state.items,
        selectRecipesLoading: (state) => state.loading,
        selectCurrentRecipe: (state) => state.current,
        selectRecipesActionLoading: (state) => state.actionLoading,
    },
});


export const recipesReducer = recipesSlice.reducer;
export const {
    selectRecipes,
    selectRecipesLoading,
    selectCurrentRecipe,
    selectRecipesActionLoading
} = recipesSlice.selectors;