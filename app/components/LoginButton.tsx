"use client";

import { supabase } from "@/lib/supabaseClient";

export default function LoginButton() {
  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/dashboard`,
      },
    });
  };

  return (
    <button onClick={handleLogin} className="bg-red-500 text-white px-6 py-3 rounded">
      Iniciar sesión con Google
    </button>
  );
}