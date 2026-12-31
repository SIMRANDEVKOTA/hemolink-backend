import { Check, Circle } from "lucide-react";
import { checkPassword } from "@/lib/password-strength";

export default function PasswordStrength({ password }: { password: string }) {
  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs">
      {checkPassword(password).map(({ label, passed }) => (
        <li key={label} className={`flex items-center gap-1 ${passed ? "text-green-700" : "text-gray-400"}`}>
          {passed ? <Check size={12} /> : <Circle size={8} />}
          {label}
        </li>
      ))}
    </ul>
  );
}