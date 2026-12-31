import api from "../../api/api"

export const authenticateSigninUser
    = (sendData, toast, reset, navigate, setLoader) => async (dispatch) =>{
        try {
            setLoader(true);
            const { data } = await api.post("/login", sendData);
            dispatch({ type: "LOGIN_USER", payload: data });
            localStorage.setItem("auth", JSON.stringify(data));
            reset();
            toast.success("Login Success");
            navigate("/");
        } catch (error) {
            console.log(error);
            toast.error(error?.response?.data?.message || "Internal Server Error");
        } finally {
            setLoader(false);
        }
    }