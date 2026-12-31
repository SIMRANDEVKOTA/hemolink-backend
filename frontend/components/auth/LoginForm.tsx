"use client";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import Field from "@/components/Field";
import { logIn } from "@/lib/auth";
import { LoginDto } from "@/lib/dto/login.dto";

const resolver = classValidatorResolver(LoginDto);

export default function LoginForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginDto>({ resolver, defaultValues: { identifier: "", password: "", remember: false } });

  // Runs only when every field is valid
  const onSubmit = (data: LoginDto) => {
    alert("Ready to send to backend");
    logIn(data.remember);
    router.push("/dashboard");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <Field label="Email or phone" error={errors.identifier?.message} {...register("identifier")} />
      <Field label="Password" type="password" error={errors.password?.message} {...register("password")} />

      <div className="flex justify-between text-sm">
        <label className="flex items-center gap-2 text-gray-500">
          <input type="checkbox" className="accent-brand" {...register("remember")} />
          Remember me
        </label>
        <Link href="/forget-password" className="text-brand">
          Forgot password?
        </Link>
      </div>

      <button className="w-full rounded-xl bg-brand py-3 text-white hover:bg-brand-dark">Log in</button>
    </form>
  );
}