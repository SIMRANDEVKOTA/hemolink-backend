import Link from "next/link";
import LoginForm from "@/components/auth/LoginForm";

export default function LoginPage() {
  return (
    <>
      <h1 className="text-2xl font-semibold">Welcome back</h1>
      <p className="mb-6 text-sm text-gray-500">Log in to continue helping.</p>

      <LoginForm />

      <p className="mt-6 text-center text-sm text-gray-500">
        New to HemoLink?{" "}
        <Link href="/register" className="text-brand">
          Create an account
        </Link>
      </p>
    </>
  );
}