"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email === "mockuser@gmail.com" && password === "Mock@123456") {
      document.cookie = "auth=true; path=/";
      window.location.href = "/items";
    } else {
      alert("Invalid email or password");
    }
  };

  const handleMockLogin = () => {
    setEmail("mockuser@gmail.com");
    setPassword("Mock@123456");
    document.cookie = "auth=true; path=/";
    window.location.href = "/items";
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-100 px-4">
      <fieldset className="bg-base-200 border border-base-300 rounded-box w-full max-w-sm p-6 shadow-xl">

        {/* Title INSIDE box */}
        <h2 className="text-3xl font-bold text-center mb-6">
          Login
        </h2>

        {/* Email */}
        <label className="label">
          <span className="label-text font-medium mb-1">Email</span>
        </label>
        <input
          type="email"
          className="input input-bordered w-full"
          placeholder="mockuser@gmail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password */}
        <label className="label mt-3">
          <span className="label-text font-medium mb-1">Password</span>
        </label>
        <input
          type="password"
          className="input input-bordered w-full"
          placeholder="Mock@123456"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Login Button */}
        <button
          onClick={handleLogin}
          className="btn btn-primary w-full mt-5"
        >
          Login
        </button>

        {/* OR Divider */}
        <div className="divider">OR</div>

        {/* Mock Login */}
        <button
          onClick={handleMockLogin}
          className="btn btn-outline btn-primary w-full"
        >
          Mock Login
        </button>

      </fieldset>
    </div>
  );
}
