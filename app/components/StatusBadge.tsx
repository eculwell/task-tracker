import { cn } from "@/lib/utils";

export type TaskStatus = "todo" | "in_progress" | "done";

export default function StatusBadge({
  status,
}: {
  status: TaskStatus;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
        status === "todo" && "bg-gray-100 text-gray-700",
        status === "in_progress" && "bg-yellow-100 text-yellow-800",
        status === "done" && "bg-green-100 text-green-800"
      )}
    >
      {status === "in_progress"
        ? "In Progress"
        : status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}