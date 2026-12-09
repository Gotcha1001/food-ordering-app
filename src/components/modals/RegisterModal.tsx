"use client";

import { useAuthModal } from "@/store/authModalStore";
import Modal from "./Modal";
import { FiAlertCircle, FiLock, FiMail, FiUser } from "react-icons/fi";
import z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(50, "Name must be less than 50 characters"),
  email: z.email("Please enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .max(100, "Password is too long"),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterModal() {
  const { isRegisterOpen, closeRegister, openLogin } = useAuthModal();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      const { error } = await authClient.signUp.email({
        name: data.name,
        email: data.email,
        password: data.password,
      });

      toast.success("Registration successful");
      reset();
      closeRegister();
      if (error) {
        return toast.error(error.message as string);
      }
    } catch (error) {
      console.error("Registration failed:", error);
    }
  };

  const handleLogin = () => {
    closeRegister();
    openLogin();
  };

  return (
    <Modal isOpen={isRegisterOpen} onClose={closeRegister}>
      <div className="rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
        {/* Header */}
        <div className="mb-7 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-white">
            <FiUser size={22} />
          </div>
          <h2 className="text-2xl font-semibold text-text">
            Create an Account
          </h2>
          <p className="mt-2 text-sm text-muted">
            Join NextFood and start ordering today
          </p>
        </div>
        <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
          {/* name input */}
          <div>
            <label
              htmlFor="register-name"
              className="mb-2 block text-sm font-medium text-text"
            >
              Full Name
            </label>
            <div className="relative">
              <FiUser
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted"
              />
              <input
                type="text"
                id="register-name"
                {...register("name")}
                placeholder="Enter your full name"
                className="w-full rounded-lg border border-border bg-white py-3 pl-10 pr-4 text-sm text-text outline-none transition placeholder:text-muted focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            {errors.name && (
              <p className="mt-1.5 flex items-center gap-1 text-xs text-error">
                <FiAlertCircle size={13} />
                {errors.name.message}
              </p>
            )}
          </div>

          {/* Enail */}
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
                  placeholder="Create a password"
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
            {/* Register button */}
            <button
              disabled={isSubmitting}
              type="submit"
              className="w-full cursor-pointer rounded-lg bg-primary py-3 font-medium text-white transition hover:bg-primary-hover mt-3"
            >
              {isSubmitting ? "Creating Account..." : "Create Account"}
            </button>
          </div>
        </form>
        <p className="mt-6 text-center text-sm text-muted">
          Already have an account?{" "}
          <button
            className="cursor-pointer font-medium text-primary hover:underline"
            type="button"
            onClick={handleLogin}
          >
            Login
          </button>
        </p>
      </div>
    </Modal>
  );
}
