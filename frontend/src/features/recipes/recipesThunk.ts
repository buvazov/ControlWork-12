import {createAsyncThunk} from "@reduxjs/toolkit";
import axiosApi from "../../api/axiosApi.ts";
import type {RootState} from "../../app/store.ts";
import type {Recipe} from "../../types";


export const fetchRecipes = createAsyncThunk<Recipe[]>(
    "recipes/fetchAll",
    async () => {
        const {data} = await axiosApi.get<Recipe[]>("/recipes");
        return data;
    }
);

export const fetchRecipesById = createAsyncThunk<Recipe, string>(
    "recipes/fetchById",
    async (id) => {
        const {data} = await axiosApi.get<Recipe>(`/recipes/${id}`);
        return data;
    }
);

export const fetchUserRecipes = createAsyncThunk<Recipe[], string>(
    "recipes/fetchByUser",
    async (userId) => {
        const {data} = await axiosApi.get<Recipe[]>(`/recipes/user/${userId}`);
        return data;
    }
)

export const createRecipe = createAsyncThunk<void, FormData, {state: RootState; rejectValue: string}>(
    "recipes/create",
    async (formData, {getState, rejectWithValue}) => {
        try {
            const token = getState().users.user?.token;
            if (!token) return rejectWithValue("No token");

            await axiosApi.post("/recipes", formData, {
                headers: {Authorization: token, "Content-Type": "multipart/form-data"},
            });
        } catch (e) {
            return rejectWithValue("Failed to create recipe");
        }
    }
);

export const deleteCocktail = createAsyncThunk<void, string, {state: RootState; rejectValue: string}>(
    "recipes/delete",
    async (id, {getState, rejectWithValue}) => {
        try {
            const token = getState().users.user?.token;
            if (!token) return rejectWithValue("No token");

            await axiosApi.delete(`/recipes/${id}`, {
                headers: {Authorization: token},
            });
        } catch (e) {
            return rejectWithValue("Failed to delete cocktail");
        }
    }
);