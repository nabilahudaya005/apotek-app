"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  function handleLogin(e) {
    e.preventDefault();
    document.cookie = "login=true; path=/; max-age=86400";
    router.push("/dashboard");
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-pink-50 via-rose-50 to-fuchsia-50 flex items-center justify-center p-4">
      <div className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-pink-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[520px] w-[520px] rounded-full bg-rose-200/40 blur-3xl" />

      <div className="relative w-full max-w-sm">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-extrabold text-pink-600">
            Apotek Sehat
          </h1>
          <p className="text-sm text-slate-600 mt-1">Sistem Manajemen Apotek</p>
        </div>

        <div className="rounded-3xl bg-white/80 backdrop-blur-xl border border-pink-200 shadow-lg p-6">
          <h2 className="text-xl font-extrabold text-slate-900">Login Admin</h2>
          <p className="text-sm text-slate-500 mb-4">Masuk dulu ya ✨</p>

          <form onSubmit={handleLogin} className="space-y-3">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="
                w-full rounded-xl border border-pink-200
                bg-white p-3
                text-slate-800
                placeholder:text-slate-400
                outline-none
                focus:ring-2 focus:ring-pink-300
                focus:text-slate-900
              "
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="
                w-full rounded-xl border border-pink-200
                bg-white p-3
                text-slate-800
                placeholder:text-slate-400
                outline-none
                focus:ring-2 focus:ring-pink-300
                focus:text-slate-900
              "
            />

            <button
              type="submit"
              className="
                w-full rounded-xl py-3 font-extrabold text-white
                bg-gradient-to-r from-pink-500 via-rose-500 to-fuchsia-500
                hover:brightness-110 transition
              ">
              Login
            </button>
          </form>

          <p className="mt-4 text-xs text-center text-slate-500">
            © {new Date().getFullYear()} Apotek Sehat
          </p>
        </div>
      </div>
    </div>
  );
}
