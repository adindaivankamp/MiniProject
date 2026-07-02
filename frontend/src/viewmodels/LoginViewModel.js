import { useNavigate } from "react-router-dom";
import { loginApi } from "../api/authApi";
import useAuthStore from "../stores/authStore";

const LoginViewModel = () => {
  const navigate = useNavigate();

  const setLogin = useAuthStore((state) => state.setLogin);

  const login = async (email, password) => {
    try {
      const response = await loginApi({
        email,
        password,
      });

      if (response.success) {
        setLogin(response.user, response.token);

        navigate("/books");
      }

      return response;
    } catch (error) {
      return {
        success: false,
        message:
          error.response?.data?.message || "Terjadi kesalahan",
      };
    }
  };

  return {
    login,
  };
};

export default LoginViewModel;