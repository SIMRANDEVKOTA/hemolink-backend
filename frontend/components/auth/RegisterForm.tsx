"use client";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useRouter } from "next/navigation";
import { useForm, useWatch } from "react-hook-form";
import Field from "@/components/Field";
import PasswordStrength from "@/components/auth/PasswordStrength";
import { BLOOD_GROUPS, RegisterDto } from "@/lib/dto/register.dto";

const resolver = classValidatorResolver(RegisterDto);

const choice =
  "block cursor-pointer rounded-lg border border-gray-300 py-2 text-center text-sm peer-checked:border-brand peer-checked:bg-brand peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand";

export default function RegisterForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<RegisterDto>({
    resolver,
    defaultValues: { role: "donor", fullName: "", email: "", phone: "", city: "", password: "", confirmPassword: "" },
  });

  const password = useWatch({ control, name: "password" });

  const onSubmit = () => {
    alert("Ready to send to backend");
    router.push("/login");
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <fieldset>
        <legend className="mb-1 text-sm font-medium">I want to</legend>
        <div className="grid grid-cols-2 gap-2">
          <label>
            <input type="radio" value="donor" className="peer sr-only" {...register("role")} />
            <span className={choice}>Donate blood</span>
          </label>
          <label>
            <input type="radio" value="recipient" className="peer sr-only" {...register("role")} />
            <span className={choice}>Request blood</span>
          </label>
        </div>
      </fieldset>

      <Field label="Full Name" error={errors.fullName?.message} {...register("fullName")} />
      <Field label="Email" type="email" error={errors.email?.message} {...register("email")} />
      <Field label="Phone" type="tel" error={errors.phone?.message} {...register("phone")} />
      <Field label="City" error={errors.city?.message} {...register("city")} />
      <Field label="Password" type="password" error={errors.password?.message} {...register("password")} />
      <PasswordStrength password={password} />
      <Field label="Confirm password" type="password" error={errors.confirmPassword?.message} {...register("confirmPassword")} />

      <fieldset>
        <legend className="mb-1 text-sm font-medium">Blood type</legend>
        <div className="grid grid-cols-4 gap-2">
          {BLOOD_GROUPS.map((group) => (
            <label key={group}>
              <input type="radio" value={group} className="peer sr-only" {...register("bloodGroup")} />
              <span className={choice}>{group}</span>
            </label>
          ))}
        </div>
        {errors.bloodGroup && <p className="mt-1 text-xs text-red-600">{errors.bloodGroup.message}</p>}
      </fieldset>

      <button className="w-full rounded-xl bg-brand py-3 text-white hover:bg-brand-dark">Create account</button>
    </form>
  );
}