export default function Home() {
  return (
    <div className="flex h-screen bg-[#1a1f2c] text-white">
      {/* Sidebar */}
      <div className="w-20 bg-[#23283a] flex flex-col items-center py-6 space-y-8">
        {/* Placeholders for icons/buttons */}
        <div className="w-10 h-10 rounded-full bg-gray-700"></div>
        <div className="w-10 h-10 rounded-full bg-gray-700"></div>
        <div className="w-10 h-10 rounded-full bg-gray-700"></div>
        <div className="w-10 h-10 rounded-full bg-gray-700"></div>
        <div className="w-10 h-10 rounded-full bg-gray-700"></div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center">
        {/* Circle Scan Button */}
        <div className="relative">
          <div className="w-64 h-64 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 flex items-center justify-center text-3xl font-bold animate-pulse shadow-[0_0_40px_rgba(59,130,246,0.8)]">
            SCAN
          </div>
        </div>

        {/* AI Mode / Manual Mode Toggle */}
        <div className="flex mt-8 space-x-2 bg-gray-700 rounded-full p-1">
          <button className="px-4 py-2 rounded-full bg-blue-500 font-semibold">
            AI Mode
          </button>
          <button className="px-4 py-2 rounded-full hover:bg-gray-600">
            Manual Mode
          </button>
        </div>
      </div>
    </div>
  );
}
