export default function TaskGrid() {
  const tasks = [
    { id: 1, title: "Docker setup", status: "done" },
    { id: 2, title: "Next.js scaffold", status: "in_progress" },
    { id: 3, title: "Tailwind styling", status: "in_progress" },
    { id: 4, title: "Prisma schema", status: "todo" },
    { id: 5, title: "API routes", status: "todo" },
    { id: 6, title: "Write tests", status: "todo" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
      {tasks.map((task) => (
        <div key={task.id} className="bg-white border border-gray-200 rounded-lg p-4">
          <p className="font-medium">{task.title}</p>
          <p className="text-sm text-gray-500 mt-1">{task.status}</p>
        </div>
      ))}
    </div>
  );
}