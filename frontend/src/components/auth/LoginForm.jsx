import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { login as loginService } from "../../services/authService";
import { useAuth } from "../../context/AuthContext";

export default function LoginForm() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      const response = await loginService(
        data.email,
        data.password
      );

      login(response);

      toast.success("Welcome to AetherDB 🚀");

      navigate("/");
    } catch (err) {
      toast.error(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="mt-8 space-y-5"
    >
      <div>
        <input
          type="email"
          placeholder="Email"
          className="w-full rounded-xl bg-slate-800 p-4 text-white"
          {...register("email", {
            required: "Email required",
          })}
        />

        {errors.email && (
          <p className="text-red-400 text-sm mt-1">
            {errors.email.message}
          </p>
        )}
      </div>

      <div>
        <input
          type="password"
          placeholder="Password"
          className="w-full rounded-xl bg-slate-800 p-4 text-white"
          {...register("password", {
            required: "Password required",
          })}
        />

        {errors.password && (
          <p className="text-red-400 text-sm mt-1">
            {errors.password.message}
          </p>
        )}
      </div>

      <button
        disabled={loading}
        className="w-full rounded-xl bg-indigo-600 p-4 font-semibold hover:bg-indigo-500 transition"
      >
        {loading ? "Signing In..." : "Sign In"}
      </button>
    </form>
  );
}