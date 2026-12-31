import { Bell, HandHeart, UserPlus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";

const steps = [
  { Icon: UserPlus, title: "Create your profile", text: "Sign up and add your blood type and location." },
  { Icon: Bell, title: "Post or receive a request", text: "Requesters post needs; matched donors get an alert." },
  { Icon: HandHeart, title: "Connect and donate", text: "Chat, confirm and meet at the hospital." },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="mx-auto max-w-6xl px-6 py-10">
        <section className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <h1 className="text-4xl font-bold md:text-5xl">
              Connect. Respond. <span className="text-brand">Save.</span>
            </h1>
            <p className="mt-6 max-w-md text-gray-500">
              When every minute matters, HemoLink matches you with suitable donors nearby and lets you help someone.
              Together, we make blood donation simpler, faster, and more accessible for everyone in need.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/register" className="rounded-xl bg-brand px-6 py-3 text-sm text-white hover:bg-brand-dark">
                Request blood
              </Link>
              <Link href="/register" className="rounded-xl border border-gray-200 bg-white px-6 py-3 text-sm font-medium">
                Become a donor
              </Link>
            </div>
          </div>
          <Image
            src="/hero.png"
            alt="A hand receiving a drop of donated blood"
            width={700}
            height={300}
            className="h-auto w-full"
          />
        </section>

        <section className="mt-10">
          <p className="text-brand">How It Works</p>
          <h2 className="mt-1 text-lg font-semibold">Three steps to help arrive.</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {steps.map(({ Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md">
                <Icon className="text-brand" />
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-gray-500">{text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}