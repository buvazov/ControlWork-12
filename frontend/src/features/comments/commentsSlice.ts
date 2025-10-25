import {createSlice} from "@reduxjs/toolkit";
import {addComment, deleteComment, fetchComments} from "./commentsThunk.ts";
import type {Comment} from "../../types";

interface CommentsState {
    items: Comment[];
    loading: boolean;
    actionLoading: boolean;
}

const initialState: CommentsState = {
    items: [],
    loading: false,
    actionLoading: false,
}

const commentsSlice = createSlice({
    name: "comments",
    initialState,
    reducers: {
        clearComments: (state) => {state.items = [];}
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchComments.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchComments.fulfilled, (state, {payload}) => {
                state.loading = false;
                state.items = payload;
            })
            .addCase(fetchComments.rejected, (state) => {
                state.loading = false;
            })

            .addCase(addComment.pending, (state) => {
                state.actionLoading = true;
            })
            .addCase(addComment.fulfilled, (state, {payload}) => {
                state.actionLoading = false;
                state.items.unshift(payload);
            })
            .addCase(addComment.rejected, (state) => {
                state.actionLoading = false;
            })

            .addCase(deleteComment.pending, (state) => {
                state.actionLoading = true;
            })
            .addCase(deleteComment.fulfilled, (state) => {
                state.actionLoading = false;
            })
            .addCase(deleteComment.rejected, (state) => {
                state.actionLoading = false;
            })
    },
    selectors: {
        selectComments: (state) => state.items,
        selectCommentsLoading: (state) => state.loading,
    }
});

export const {clearComments} = commentsSlice.actions;
export const {
    selectComments,
    selectCommentsLoading,
} = commentsSlice.selectors;
export const commentsReducer = commentsSlice.reducer;