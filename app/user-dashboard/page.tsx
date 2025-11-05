"use client"

import { useRouter } from "next/navigation";

export default function UserDashboard() {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch("/api/logout", { method: "POST" });
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-green-600 text-white p-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">User Dashboard</h1>
          <button
            onClick={handleLogout}
            className="bg-green-700 hover:bg-green-800 px-4 py-2 rounded transition"
          >
            Logout
          </button>
        </div>
      </nav>

      <main className="container mx-auto p-8">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-2xl font-semibold mb-4">Welcome back!</h2>
          <p className="text-gray-600">
            Here's your personal dashboard with your activities and information.
          </p>
        </div>
      </main>
    </div>
  );
}
