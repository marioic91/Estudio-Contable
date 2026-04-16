"use client";

import { supabase } from "@/lib/supabaseClient";
import ClientesTable from "../components/ClientesTable";
import { useUser } from "@/lib/useUser";
import { useRouter } from "next/navigation";
import { useEffect } from "react";


export default function Dashboard() {
  const user = useUser();
  const router = useRouter();
  const handleLogout = async () => {
    await supabase.auth.signOut();

    router.replace("/");
  };

  useEffect(() => {
    if (user === null) return;

    if (!user) {
      router.push("/");
    }
  }, [user]);

  if (!user) return <p>Cargando...</p>;

  return (
    <div className="p-10">
      <button onClick={handleLogout}>
        Cerrar sesión
      </button>

      <h1 className="text-2xl mb-6">DASHBOARD</h1>
      <ClientesTable />
    </div>

  );
}