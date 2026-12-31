import Image from "next/image";
import Navbar from "@/components/Navbar";

// Navbar, form card and picture shared by login, register and forget password
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-8 lg:grid-cols-2">
        <section className="w-full max-w-md justify-self-center rounded-2xl bg-white p-8 shadow-lg">
          {children}
        </section>
        <Image
          src="/hero.png"
          alt="A hand receiving a drop of donated blood"
          width={700}
          height={300}
          className="hidden h-auto w-full lg:block"
        />
      </main>
    </div>
  );
}