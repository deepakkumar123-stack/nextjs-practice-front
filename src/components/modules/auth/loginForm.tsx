"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Input from "@/components/ui/input";
import Button from "@/components/ui/button";

// ✅ Yup validation schema
const schema = yup.object({
  email: yup
    .string()
    .email("Invalid email address")
    .required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

type FormData = yup.InferType<typeof schema>;

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    reset();
    console.log(data);
    // TODO: call your API here
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      {/* Email */}
      <Input
        label="Email"
        type="email"
        placeholder="Enter your email"
        variant={errors.email ? "error" : "default"}
        errorMessage={errors.email?.message}
        {...register("email")}
      />

      {/* Password */}
      <Input
        label="Password"
        type="password"
        placeholder="Enter your password"
        variant={errors.password ? "error" : "default"}
        errorMessage={errors.password?.message}
        {...register("password")}
      />

      {/* Submit Button */}
      <Button
        type="submit"
        variant="primary"
        shape="rounded"
        className="w-full"
      >
        Login
      </Button>
    </form>
  );
}
