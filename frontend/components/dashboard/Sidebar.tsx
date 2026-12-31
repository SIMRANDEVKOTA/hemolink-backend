import { Bell, ClipboardList, Droplet, Info, LayoutGrid, Search, ShieldAlert, User } from "lucide-react";
import Logo from "@/components/Logo";

const menu = [
  { title: "Main", items: [["Overview", LayoutGrid], ["Find Request", Droplet], ["Find Donors", Search], ["My Requests", ClipboardList]] },
  { title: "Account", items: [["Notifications", Bell], ["My Profile", User]] },
  { title: "Support", items: [["Emergency Support", ShieldAlert], ["About HemoLink", Info]] },
] as const;

export default function Sidebar() {
  return (
    <aside className="hidden w-60 shrink-0 border-r border-gray-200 bg-white p-4 md:block">
      <Logo />
      {menu.map((section) => (
        <div key={section.title} className="mt-6">
          <p className="mb-2 text-xs uppercase text-gray-400">{section.title}</p>
          {section.items.map(([name, Icon]) => (
            <p
              key={name}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm ${
                name === "Overview" ? "bg-blush font-medium text-brand" : "text-gray-500"
              }`}
            >
              <Icon size={16} /> {name}
            </p>
          ))}
        </div>
      ))}
    </aside>
  );
}