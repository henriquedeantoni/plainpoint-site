interface AuthState {
    user: any;
    clientSecret: any;
}

const initialState: AuthState = {
    user: null,
    clientSecret: null,
}

export const authReducer = (state: AuthState = initialState, action): AuthState => {
    switch (action.type) {
        case "LOGIN_USER":
            return { ...state, user: action.payload};
        case "CLIENT_SECRET":
            return { ...state, clientSecret: action.payload };
        default:
            return state;
    }
}
