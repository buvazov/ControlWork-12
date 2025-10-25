import {createAsyncThunk} from "@reduxjs/toolkit";
import axiosApi from "../../api/axiosApi.ts";
import type {RegisterMutation, User, ValidationError, LoginMutation, GlobalError} from "../../types";
import {isAxiosError} from "axios";
import {unsetUser} from "./usersSlice.ts";
import type {RootState} from "../../app/store.ts";

export const register = createAsyncThunk<User, RegisterMutation, {rejectValue: ValidationError}>(
    'users/register',
    async (registerMutation, {rejectWithValue}) => {
        try {
            const {data: user} = await axiosApi.post<User>('/users', registerMutation);
            return user;
        } catch (e) {
            if (isAxiosError(e) && e.response && e.response.status === 400) {
                return rejectWithValue(e.response.data);
            }

            throw e;
        }
    }
);

export const login = createAsyncThunk<User, LoginMutation, {rejectValue: GlobalError}>(
    'users/login',
    async (LoginMutation, {rejectWithValue}) => {
        try {
            const {data: user} = await axiosApi.post<User>('/users/sessions', LoginMutation);
            return user;
        } catch (e) {
            if (isAxiosError(e) && e.response && e.response.status === 400) {
                return rejectWithValue(e.response.data);
            }

            throw e;
        }
    }
);

export const logout = createAsyncThunk<void, undefined, { state: RootState }>(
    'users/logout',
    async (_, { getState, dispatch }) => {
        const token = getState().users.user?.token;
        await axiosApi.delete('/users/sessions', { headers: { Authorization: token } });
        dispatch(unsetUser());
    },
);

export const googleLogin = createAsyncThunk<User, string, {rejectValue: GlobalError}>(
    'users/googleLogin',
    async (credential, {rejectWithValue}) => {
        try {
            const {data: user} = await axiosApi.post("/users/google", {credential});
            return user;
        } catch (e) {
            if (isAxiosError(e) && e.response && e.response.status === 400) {
                return rejectWithValue(e.response.data);
            }

            throw e;
        }
    }
);