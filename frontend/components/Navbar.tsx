import Link from "next/link";
import Logo from "@/components/Logo";

export default function Navbar() {
  return (
    <header className="flex items-center justify-between px-6 py-4">
      <Logo />
      <nav className="hidden gap-6 text-sm text-gray-500 md:flex">
        <Link href="/">Home</Link>
        <span>Donate Blood</span>
        <span>Request Blood</span>
        <span>About</span>
      </nav>
      <div className="flex items-center gap-4 text-sm">
        <Link href="/login">Log in</Link>
        <Link href="/register" className="rounded-lg bg-brand px-4 py-2 text-white">
          Sign up
        </Link>
      </div>
    </header>
  );
}