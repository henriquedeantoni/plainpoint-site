import { configureStore } from "@reduxjs/toolkit";

const initialState = {
    // todo auth: { user, selectedUserCheckoutAddress: selectUserCheckoutAddress },
}

export const store = configureStore({
    reducer: {
    // todo    
    },
    preloadedState: initialState,

})