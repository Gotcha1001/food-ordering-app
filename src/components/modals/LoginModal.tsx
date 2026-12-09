"use client";

import { useAuthModal } from "@/store/authModalStore";
import Modal from "./Modal";
import { FiAlertCircle, FiLock, FiMail, FiUser } from "react-icons/fi";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

const loginSchema = z.object({
  email: z.email("Please enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(100, "Password is too long"),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginModal() {
  const { isLoginOpen, closeLogin, openRegister } = useAuthModal();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      const { error } = await authClient.signIn.email({
        email: data.email,
        password: data.password,
      });

      toast.success("Login successful");
      reset();
      closeLogin();
      if (error) {
        return toast.error(error.message as string);
      }
    } catch (error) {
      console.error("Registration failed:", error);
    }
  };

  const handleRegister = () => {
    closeLogin();
    openRegister();
  };

  return (
    <Modal isOpen={isLoginOpen} onClose={closeLogin}>
      <div className="rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
        {/* Header */}
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
            <FiUser size={22} />
          </div>
          <h2 className="text-2xl font-semibold text-text">Welcome Back</h2>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          {/* Email */}
          <div>
            <label
              htmlFor="register-email"
              className="mb-2 block text-sm font-medium text-text"
            >
              Email Address
            </label>
            <div className="relative">
              <FiMail
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                type="email"
                id="register-email"
                {...register("email")}
                placeholder="Enter your email"
                required
                className="w-wull rounded-lg border border-border bg-white py-3 pl-10 pr-4 text-sm text-text outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            {errors.email && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-error">
                <FiAlertCircle size={13} />
                {errors.email.message}
              </p>
            )}
            {/* Password */}
            <div>
              <label
                htmlFor="register-password"
                className="mb-2 block text-sm font-medium text-text"
              >
                Password
              </label>
              <div className="relative">
                <FiLock
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
                />
                <input
                  type="password"
                  id="password"
                  {...register("password")}
                  placeholder="Enter Your Password"
                  required
                  minLength={6}
                  className="w-full rounded-lg border border-border bg-white py-3 pl-10 pr-4 text-sm text-text outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              {errors.password && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-error">
                  <FiAlertCircle size={13} />
                  {errors.password.message}
                </p>
              )}
            </div>
            {/* Login button */}
            <button
              disabled={isSubmitting}
              type="submit"
              className="w-full cursor-pointer rounded-lg bg-primary py-3 mt-3 font-medium text-white transition hover:bg-primary-hover"
            >
              {isSubmitting ? "Logging In..." : "Login"}
            </button>
          </div>
        </form>
        <p className="mt-6 text-center text-sm text-muted">
          Don&apos;t have an account?{" "}
          <button
            className="cursor-pointer font-medium text-primary hover:underline"
            type="button"
            onClick={handleRegister}
          >
            Create Account
          </button>
        </p>
      </div>
    </Modal>
  );
}
