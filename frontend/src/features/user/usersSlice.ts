import type {GlobalError, User, ValidationError} from "../../types";
import {createSlice} from "@reduxjs/toolkit";
import {googleLogin, login, register} from "./usersThunk.ts";

interface UsersState {
    user: User | null;
    registerLoading: boolean;
    registerError: ValidationError | null;
    loginLoading: boolean;
    loginError: GlobalError | null;
}

const userFromStorge = localStorage.getItem("user");

const initialState: UsersState = {
    user: userFromStorge ? JSON.parse(userFromStorge) : null,
    registerLoading: false,
    registerError: null,
    loginLoading: false,
    loginError: null
};

const usersSlice = createSlice({
    name: 'users',
    initialState,
    reducers: {
        unsetUser: (state) => {
            state.user = null;
            state.registerError = null;
            state.loginError = null;
            localStorage.removeItem("user");
        },
    },
    extraReducers: builder => {
        builder
            .addCase(register.pending, (state) => {
                state.registerLoading = true;
                state.registerError = null;
            })
            .addCase(register.fulfilled, (state, {payload: user}) => {
                state.registerLoading = false;
                state.user = user;
                localStorage.setItem("user", JSON.stringify(user));
            })
            .addCase(register.rejected, (state, {payload: error}) => {
                state.registerLoading = false;
                state.registerError = error || null;
            })

            .addCase(login.pending, (state) => {
                state.loginLoading = true;
                state.loginError = null;
            })
            .addCase(login.fulfilled, (state, {payload: user}) => {
                state.loginLoading = false;
                state.user = user;
                localStorage.setItem("user", JSON.stringify(user));
            })
            .addCase(login.rejected, (state, {payload: error}) => {
                state.loginLoading = false;
                state.loginError = error || null
            })

            .addCase(googleLogin.pending, (state) => {
                state.loginLoading = true;
                state.loginError = null;
            })
            .addCase(googleLogin.fulfilled, (state, {payload: user}) => {
                state.loginLoading = false;
                state.user = user;
                localStorage.setItem("user", JSON.stringify(user));
            })
            .addCase(googleLogin.rejected, (state, {payload: error}) => {
                state.loginLoading = false;
                state.loginError = error || null
            });
    },
    selectors: {
        selectUser: (state) => state.user,
        selectRegisterLoading: (state) => state.registerLoading,
        selectRegisterError: (state) => state.registerError,
        selectLoginLoading: (state) => state.loginLoading,
        selectLoginError: (state) => state.loginError
    }
});

export const usersReducer = usersSlice.reducer;
export const { unsetUser } = usersSlice.actions;
export const {
    selectUser,
    selectRegisterLoading,
    selectRegisterError,
    selectLoginLoading,
    selectLoginError
} = usersSlice.selectors;