import type { InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

// A label, an input and its error message
export default function Field({ label, error, ...inputProps }: Props) {
  return (
    <label className="block text-sm font-medium">
      {label}
      <input
        {...inputProps}
        aria-invalid={!!error}
        className={`mt-1 w-full rounded-lg border bg-white px-3 py-2 outline-none focus:border-brand ${
          error ? "border-red-600" : "border-gray-300"
        }`}
      />
      {error && <span className="mt-1 block text-xs text-red-600">{error}</span>}
    </label>
  );
}