import authAxious from "../Config/interceptor";

const API_LOGIN = "/login/LoginUser";

const loginUser = async (credentials) => {
    const response = await authAxious.post(API_LOGIN, credentials);
    return response.data;
};

const loginService = {
    loginUser
};

export default loginService;