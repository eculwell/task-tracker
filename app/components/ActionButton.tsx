import { cn } from "@/lib/utils";
export default function ActionButton({
  children,
  variant = "primary",
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger";
}) {
  return (
    <button
      className={cn(
        "px-4 py-2 rounded-md text-sm font-medium transition-colors",
        "focus:outline-none focus:ring-2 focus:ring-offset-2",
        variant === "primary" &&
          "bg-black text-white hover:bg-gray-800 focus:ring-gray-500",
        variant === "secondary" &&
          "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50 focus:ring-gray-400",
        variant === "danger" &&
          "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500"
      )}
    >
      {children}
    </button>
  );
}