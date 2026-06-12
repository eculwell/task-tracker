import Link from "next/link";

export default function HomePage() {
  return (
    <div className="max-w-lg">
      <h1 className="text-2xl font-semibold mb-2">
        Welcome to Task Tracker
      </h1>

      <p className="text-gray-600 mb-4">
        A simple app to manage tasks. Built module by module during onboarding.
      </p>

      <Link
        href="/tasks"
        className="inline-block bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
      >
        View Tasks →
      </Link>
    </div>
  );
}