import LoginViewModel from "../viewmodels/LoginViewModel";
import { useForm } from "react-hook-form";

function LoginPageRHF() {
  const { login } = LoginViewModel();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    const result = await login(data.email, data.password);

    if (!result.success) {
      alert(result.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-lg shadow-md w-96"
      >
        <h1 className="text-2xl font-bold mb-6 text-center">
          Login (React Hook Form)
        </h1>

        {/* Email */}
        <div className="mb-4">
          <input
            type="email"
            placeholder="Email"
            className="border w-full p-2 rounded"
            {...register("email", {
              required: "Email wajib diisi",
            })}
          />

          {errors.email && (
            <p className="text-red-500 text-sm mt-1">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div className="mb-4">
          <input
            type="password"
            placeholder="Password"
            className="border w-full p-2 rounded"
            {...register("password", {
              required: "Password wajib diisi",
            })}
          />

          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {isSubmitting ? "Sedang Login..." : "Login"}
        </button>
      </form>
    </div>
  );
}

export default LoginPageRHF;