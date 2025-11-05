"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    if (res.ok) {
      const data = await res.json();
      if (data.role === "admin") router.push("/admin-dashboard");
      else router.push("/user-dashboard");
    } else {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 text-gray-800">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded shadow-md w-80"
      >
        <h1 className="text-2xl font-semibold mb-4 text-center text-gray-600">
          Login
        </h1>

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full border p-2 rounded mb-3"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full border p-2 rounded mb-4"
        />

        <button
          type="submit"
          className="w-full bg-gray-600 text-white py-2 rounded hover:bg-gray-700 transition"
        >
          Log In
        </button>

        <div className="mt-6 text-center text-sm text-gray-600">
          <p className="mb-2">Test Credentials:</p>
          <p>
            Admin:{" "}
            <span className="font-mono bg-gray-100 px-2 py-1 rounded">
              admin / admin123
            </span>
          </p>
          <p>
            User:{" "}
            <span className="font-mono bg-gray-100 px-2 py-1 rounded">
              user / user123
            </span>
          </p>
        </div>
      </form>
    </div>
  );
}
