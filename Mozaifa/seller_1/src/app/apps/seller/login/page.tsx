"use client";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import api from "@/lib/api";

export default function Login() {
  const [user, setUser] = useState({ identifier: "", password: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const loginMutation = useMutation({
    mutationFn: () => api.post("/seller/login", user), // only body
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    loginMutation.mutate();
  };

  return (
    <div className="container mx-auto h-screen">
      <form onSubmit={handleSubmit}>
        <div className="flex flex-col gap-4 pt-5 p-2">
          <input
            type="text"
            name="identifier"
            placeholder="Username"
            className="border border-gray-300 p-2"
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="border border-gray-300 p-2"
            onChange={handleChange}
          />
          <button type="submit">Login</button>
        </div>
      </form>
    </div>
  );
}
