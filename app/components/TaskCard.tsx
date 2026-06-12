export default function TaskCard() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 max-w-sm">
      <div className="flex items-start justify-between mb-2">
        <h3 className="font-semibold text-gray-900">Set up Docker Compose</h3>
        <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-0.5 rounded-full">
          Done
        </span>
      </div>
      <p className="text-sm text-gray-500">
        Configure all four services to run together locally.
      </p>
      <div className="mt-3 text-xs text-gray-400">Assigned to: Alex</div>
    </div>
  );
}