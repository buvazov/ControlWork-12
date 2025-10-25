import {createAsyncThunk} from "@reduxjs/toolkit";
import type {Comment} from "../../types";
import axiosApi from "../../api/axiosApi.ts";
import type {RootState} from "../../app/store.ts";

export const fetchComments  = createAsyncThunk<Comment[], string>(
    "comments/fetchByRecipe",
    async (recipeId) => {
        const {data} = await axiosApi.get<Comment[]>(`/recipes/${recipeId}/comments`);
        return data;
    }
);

export const addComment = createAsyncThunk<Comment, {recipeId: string; text: string}, {state: RootState; rejectValue: string}>(
    "comments/add",
    async ({recipeId, text}, {getState, rejectWithValue}) => {
        try {
            const token = getState().users.user?.token;
            if (!token) return rejectWithValue("No token");

            const {data} = await axiosApi.post<Comment>(`/recipes/${recipeId}/comments`, {text}, {
                headers: {Authorization: token}
            });
            return data;
        } catch (e) {
            return rejectWithValue("Failed to create recipe");
        }
    }
);

export const deleteComment = createAsyncThunk<void, string, {state: RootState; rejectValue: string}>(
    "comments/delete",
    async (id, {getState, rejectWithValue}) => {
        try {
            const token = getState().users.user?.token;
            if (!token) return rejectWithValue("No token");

            await axiosApi.delete(`/comments/${id}`, {
                headers: {Authorization: token},
            });
        } catch (e) {
            return rejectWithValue("Failed to delete cocktail");
        }
    }
);