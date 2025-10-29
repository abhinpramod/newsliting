import axiosInstance from "../utils/axiosInstance";


const isAuthenticated = async () => {
  try {
    const response = await axiosInstance.get("/auth/checkAuth");
    console.log(response.data);
    const isAuth = response.data.isAuthenticated;
    return isAuth;

  } catch (error) {
    console.error(error);
    return false;
  }
};

export default isAuthenticated;