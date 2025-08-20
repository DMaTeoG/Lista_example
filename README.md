# Lista_example
export default function TaskList() {
  const tasks = [
    { id: 1, text: "Take out the trash", time: "9:00 AM", done: true },
    { id: 2, text: "Do homework", time: "12:00 PM", done: true },
    { id: 3, text: "Go to grocery store", time: "1:00 PM", done: false },
    { id: 4, text: "Run 5 kilometers", time: "4:20 PM", done: false },
    { id: 5, text: "Load the dishwasher", time: "9:00 PM", done: false },
    { id: 6, text: "Take out the trash", time: "9:00 AM", done: false },
  ];

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white shadow-lg rounded-xl p-6 w-96">
        {/* Encabezado */}
        <div className="flex justify-between items-center mb-4 text-gray-600 text-sm">
          <span>Tue Feb 18 2025</span>
          <span>9:31:25 p.m.</span>
        </div>

        <h2 className="text-lg font-semibold text-gray-800 mb-4">List Tailwind</h2>

        {/* Lista de tareas */}
        <ul className="space-y-3">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-3 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`w-5 h-5 flex items-center justify-center rounded-full border ${
                    task.done
                      ? "bg-green-500 text-white border-green-500"
                      : "bg-white border-gray-400"
                  }`}
                >
                  {task.done && "✔"}
                </span>
                <span
                  className={`${
                    task.done ? "line-through text-gray-400" : "text-gray-700"
                  }`}
                >
                  {task.text}
                </span>
              </div>
              <span className="text-gray-500 text-sm">{task.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
