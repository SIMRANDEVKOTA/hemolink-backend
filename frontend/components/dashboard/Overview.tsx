"use client";

import { Droplet, HandHeart, Handshake } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Sidebar from "@/components/dashboard/Sidebar";
import { logOut } from "@/lib/auth";

const stats = [
  { value: 3, label: "Nearby requests", Icon: Droplet },
  { value: 1, label: "My active requests", Icon: HandHeart },
  { value: 3, label: "Donations made", Icon: Handshake },
];

// Sample data until the backend sends real requests
const requests = [
  { group: "O+", hospital: "Norvic International Hospital", area: "Thapathali, Kathmandu", time: "12 min ago" },
  { group: "B+", hospital: "Grande International Hospital", area: "Tokha, Kathmandu", time: "20 min ago" },
];

const card = "rounded-xl border border-gray-100 bg-white p-5 shadow-sm";
const outline = "rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium";

export default function Overview() {
  const router = useRouter();
  const [available, setAvailable] = useState(false);

  const handleLogOut = () => {
    logOut();
    router.push("/login");
  };

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1">
        <header className="flex justify-between border-b border-gray-200 bg-white px-6 py-3 text-sm">
          <span className="font-semibold">Overview</span>
          <button className="text-brand" onClick={handleLogOut}>
            Log out
          </button>
        </header>

        <div className="space-y-6 p-6">
          <div>
            <h1 className="text-3xl font-bold">Good morning, Simran</h1>
            <p className="text-sm text-gray-500">Here&apos;s what&apos;s happening in your community today.</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {stats.map(({ value, label, Icon }) => (
              <div key={label} className={`${card} flex items-center gap-4`}>
                <span className="rounded-lg bg-blush p-3 text-brand">
                  <Icon size={20} />
                </span>
                <div>
                  <p className="font-bold">{value}</p>
                  <p className="text-sm text-gray-500">{label}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-4 xl:grid-cols-[2fr_1fr]">
            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className={card}>
                  <h2 className="font-semibold">Request Blood</h2>
                  <p className="my-2 text-sm text-gray-500">Create a request and connect with suitable donors nearby.</p>
                  <button className="rounded-lg bg-brand px-4 py-2 text-sm text-white">Create Request</button>
                </div>
                <div className={card}>
                  <h2 className="font-semibold">Donate Blood</h2>
                  <p className="my-2 text-sm text-gray-500">Browse requests that match your blood group and location.</p>
                  <button className={outline}>Find Request</button>
                </div>
              </div>

              <h2 className="font-semibold">Nearby requests</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {requests.map((request) => (
                  <article key={request.hospital} className={card}>
                    <span className="inline-block rounded-lg bg-blush px-3 py-2 font-bold text-brand">{request.group}</span>
                    <h3 className="mt-3 font-semibold">{request.group} Blood Needed</h3>
                    <p className="mt-2 text-sm text-gray-500">
                      2 units required
                      <br />
                      {request.hospital}
                      <br />
                      {request.area}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3">
                      <span className="text-xs text-gray-400">{request.time}</span>
                      <button className={outline}>View Request</button>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className={card}>
                <h2 className="font-semibold">Donation availability</h2>
                <label className="mt-3 flex justify-between text-sm">
                  Available to donate
                  <input type="checkbox" className="h-4 w-4 accent-brand" checked={available} onChange={() => setAvailable(!available)} />
                </label>
                <p className="mt-2 text-xs text-gray-500">
                  {available ? "You appear in donor search." : "Turn on to appear in donor search."}
                </p>
              </div>
              <div className={card}>
                <h2 className="font-semibold">Looking for a donor?</h2>
                <p className="my-2 text-sm text-gray-500">Search donors by blood group and area. Contact details stay private.</p>
                <button className={`${outline} w-full`}>Find Donors</button>
              </div>
              <div className="rounded-xl bg-blush p-5">
                <h2 className="font-semibold">Need blood urgently?</h2>
                <p className="my-2 text-sm text-gray-500">Create a priority request. You will be asked to confirm first.</p>
                <button className={`${outline} w-full bg-white`}>Emergency Support</button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}