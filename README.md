# Lista_example
export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="max-w-sm bg-white shadow-md rounded-lg p-4">
        {/* Encabezado con fecha y hora */}
        <div className="flex justify-between text-sm text-gray-500 mb-4">
          <span>Tue Feb 18 2025</span>
          <span>9:31:25 p.m.</span>
        </div>

        <h2 className="text-lg font-semibold mb-4">List Tailwind</h2>

        {/* Tarea 1 */}
        <div className="flex justify-between items-center bg-green-50 rounded p-2 mb-2">
          <span className="text-gray-700">✅ take out the trash</span>
          <span className="text-gray-500 text-sm">9:00 AM</span>
        </div>

        {/* Tarea 2 */}
        <div className="flex justify-between items-center bg-green-50 rounded p-2 mb-2">
          <span className="text-gray-700">✅ do homework</span>
          <span className="text-gray-500 text-sm">12:00 PM</span>
        </div>

        {/* Tarea 3 */}
        <div className="flex justify-between items-center bg-gray-100 rounded p-2 mb-2">
          <span className="text-gray-700">go to grocery store</span>
          <span className="text-gray-500 text-sm">1:00 PM</span>
        </div>

        {/* Tarea 4 */}
        <div className="flex justify-between items-center bg-gray-100 rounded p-2 mb-2">
          <span className="text-gray-700">run 5 kilometers</span>
          <span className="text-gray-500 text-sm">4:20 PM</span>
        </div>

        {/* Tarea 5 */}
        <div className="flex justify-between items-center bg-gray-100 rounded p-2 mb-2">
          <span className="text-gray-700">load the dishwasher</span>
          <span className="text-gray-500 text-sm">9:00 PM</span>
        </div>

        {/* Tarea 6 */}
        <div className="flex justify-between items-center bg-gray-100 rounded p-2">
          <span className="text-gray-700">take out the trash</span>
          <span className="text-gray-500 text-sm">9:00 AM</span>
        </div>
      </div>
    </main>
  );
}
