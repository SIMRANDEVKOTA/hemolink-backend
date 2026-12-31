import { Droplet } from "lucide-react";
import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-lg font-bold">
      <span className="rounded-md bg-brand p-1.5 text-white">
        <Droplet size={16} />
      </span>
      HemoLink
    </Link>
  );
}