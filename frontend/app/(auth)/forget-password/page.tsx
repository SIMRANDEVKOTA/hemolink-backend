import Link from "next/link";
import ForgetPasswordForm from "@/components/auth/ForgetPasswordForm";

export default function ForgetPasswordPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold">Forgot password?</h1>
      <p className="mb-6 text-sm text-gray-500">Enter your email and we will send you a reset link.</p>

      <ForgetPasswordForm />

      <p className="mt-6 text-center text-sm">
        <Link href="/login" className="text-brand">
          Back to log in
        </Link>
      </p>
    </>
  );
}