"use client";

import { useRouter } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import Overview from "@/components/dashboard/Overview";
import { isLoggedIn } from "@/lib/auth";

const subscribe = () => () => {};

export default function HomePage() {
  const router = useRouter();
  // null on the server, then true or false in the browser
  const loggedIn = useSyncExternalStore(subscribe, isLoggedIn, () => null);

  useEffect(() => {
    if (loggedIn === false) router.replace("/login");
  }, [loggedIn, router]);

  return loggedIn ? <Overview /> : null;
}