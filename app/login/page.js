"use client";
import { useState } from "react";
import { auth } from "@/lib/firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleSignup = async () => {
    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);
      console.log("Signup success:", userCred.user);
      router.push("/dashboard");
    } catch (error) {
  console.log("FULL ERROR OBJECT:", error);
  alert(error.code + " : " + error.message);
}

  };

  const handleLogin = async () => {
    try {
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      console.log("Login success:", userCred.user);
      router.push("/dashboard");
    } catch (error) {
      console.error("Login error FULL:", error);
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-80">
        <h2 className="text-2xl font-bold text-green-700 mb-4 text-center">
          Login / Signup
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border rounded mb-3"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 border rounded mb-4"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-green-600 text-white py-2 rounded mb-2"
        >
          Login
        </button>

        <button
          onClick={handleSignup}
          className="w-full bg-gray-700 text-white py-2 rounded"
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}
