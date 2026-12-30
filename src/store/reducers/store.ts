import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "./authReducer";

const user = localStorage.getItem("auth")
    ? JSON.parse(localStorage.getItem("auth"))
    : null;

const initialState = {
    auth: { user },
}

export const store = configureStore({
    reducer: {
        auth: authReducer,
    },
    preloadedState: initialState,

})