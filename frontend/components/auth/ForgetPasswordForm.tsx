"use client";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm } from "react-hook-form";
import Field from "@/components/Field";
import { ForgetPasswordDto } from "@/lib/dto/forget-password.dto";

const resolver = classValidatorResolver(ForgetPasswordDto);

export default function ForgetPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgetPasswordDto>({ resolver, defaultValues: { email: "" } });

  const onSubmit = () => alert("Ready to send to backend");

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <Field label="Email" type="email" error={errors.email?.message} {...register("email")} />
      <button className="w-full rounded-xl bg-brand py-3 text-white hover:bg-brand-dark">Send reset link</button>
    </form>
  );
}