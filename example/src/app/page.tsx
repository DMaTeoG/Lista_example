export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="max-w-sm bg-white shadow-md rounded-lg p-4">
        <div className="flex justify-between text-sm text-gray-500 mb-4">
          <span>Tue Feb 18 2025</span>
          <span>9:31:25 p.m.</span>
        </div>

        <h2 className="text-lg font-semibold mb-4 text-black">List Tailwind</h2>
        <div className="flex justify-between mb-4">
          <span className="flex-1 text-center text-xs font-medium text-gray-500">s</span>
          <span className="flex-1 text-center text-xs font-medium text-gray-500">M</span>
          <span className="flex-1 text-center text-xs font-medium text-gray-500">T</span>
          <span className="flex-1 text-center text-xs font-medium text-gray-500">w</span>
          <span className="flex-1 text-center text-xs font-medium text-gray-500">t</span>
          <span className="flex-1 text-center text-xs font-medium text-gray-500">f</span>
          <span className="flex-1 text-center text-xs font-medium text-gray-500">s</span>
        </div>
        <div className="flex justify-between mb-4">
          <span className="flex-1 text-center text-xs font-medium text-gray-500">24</span>
          <span className="flex-1 text-center text-xs font-medium text-gray-500">25</span>
          <span className="flex-1 text-center text-xs font-medium text-gray-500">26</span>
          <span className="flex-1 text-center text-xs font-medium text-gray-500">27</span>
          <span className="flex-1 text-center text-xs font-medium text-gray-500">28</span>
          <span className="flex-1 text-center text-xs font-medium text-gray-500">29</span>
          <span className="flex-1 text-center text-xs font-medium text-gray-500">30</span>
        </div>

      
        <div className="flex justify-between items-center bg-blue-100 rounded p-2 mb-2">
          <span className="text-gray-700 line-through">✅ take out the trash</span>
          <span className="text-gray-500 text-sm">9:00 AM</span>
        </div>

  
        <div className="flex justify-between items-center bg-blue-100 rounded p-2 mb-2">
          <span className="text-gray-700 line-through">✅ do homework</span>
          <span className="text-gray-500 text-sm">12:00 PM</span>
        </div>

       
        <div className="flex justify-between items-center bg-blue-100 rounded p-2 mb-2">
          <span className="text-gray-700">⚪ go to grocery store</span>
          <span className="text-gray-500 text-sm">1:00 PM</span>
        </div>

        {/* Tarea 4 */}
        <div className="flex justify-between items-center bg-blue-100 rounded p-2 mb-2">
          <span className="text-gray-700">⚪ run 5 kilometers</span>
          <span className="text-gray-500 text-sm">4:20 PM</span>
        </div>


        <div className="flex justify-between items-center bg-blue-100 rounded p-2 mb-2">
          <span className="text-gray-700">⚪ load the dishwasher</span>
          <span className="text-gray-500 text-sm">9:00 PM</span>
        </div>

   
        <div className="flex justify-between items-center bg-blue-100 rounded p-2">
          <span className="text-gray-700">⚪ take out the trash</span>
          <span className="text-gray-500 text-sm">9:00 AM</span>
        </div>
      </div>
    </main>
  );
}