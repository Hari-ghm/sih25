import Navbar from "./Navbar";
import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);

  const handleScan = async () => {
    setLoading(true);
    try {
      const response = await fetch("http://localhost:5000/api/scans/start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      const data = await response.json();
      console.log("✅ Backend Response:", data.message);
    } catch (error) {
      console.error("❌ Error connecting to backend:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-[#1a1f2c] text-white">
      {/* Sidebar */}
      <Navbar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center">
        {/* Heading */}
        <h1 className="text-5xl font-extrabold text-center mb-12 tracking-widest text-white drop-shadow-[0_0_15px_rgba(59,130,246,0.8)]">
          ZEROTRACE
        </h1>

        {/* Circle Scan Button */}
        <div className="relative">
          <button
            onClick={handleScan}
            disabled={loading}
            className="w-64 h-64 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 flex items-center justify-center text-3xl font-bold animate-pulse shadow-[0_0_40px_rgba(59,130,246,0.8)]"
          >
            {loading ? "SCANNING..." : "WIPE"}
          </button>
        </div>

        {/* AI Mode / Manual Mode Toggle */}
        <div className="flex mt-8 space-x-2 bg-gray-700 rounded-full p-1">
          <button className="px-4 py-2 rounded-full bg-blue-500 font-semibold hover:bg-gray-600">
            Manual Mode
          </button>
        </div>
      </div>
    </div>
  );
}
