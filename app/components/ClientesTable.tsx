"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import ClienteForm from "./ClienteForm";

export default function ClientesTable() {
    const [clients, setClients] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);

    const fetchClients = async () => {
        const { data, error } = await supabase.from("clients").select("*");

        if (error) {
            console.error(error);
        } else {
            setClients(data || []);
        }
        setLoading(false);
    };

    useEffect(() => {
        fetchClients();
    }, []);

    const handleDelete = async (id: string) => {
        const confirmDelete = confirm("¿Eliminar cliente?");

        if (!confirmDelete) return;

        await supabase.from("clients").delete().eq("id", id);

        fetchClients(); // 🔥 refresca la tabla
    };

    const handleEdit = (client: any) => {
        console.log("Editar cliente:", client);
    };

    // ⏳ Estado de carga
    if (loading) {
        return <p>Cargando clientes...</p>;
    }

    // 🚫 Sin datos
    if (loading) {
        return <p>Cargando...</p>;
    }

    if (clients.length === 0 && !showForm) {
        return (
            <div className="text-center mt-10">
                <h2 className="text-xl mb-4">No hay clientes cargados</h2>

                <button className="bg-blue-600 text-white px-4 py-2 rounded"
                    onClick={() => setShowForm(true)}>
                    Agregar primer cliente
                </button>
            </div>
        );
    }

    if (showForm) {
        return (
            <div className="mt-10">
                <h2 className="text-xl mb-4">Nuevo Cliente</h2>
                <ClienteForm onSuccess={() => {
                    setShowForm(false);
                    fetchClients();
                }} />
            </div>
        );
    }

    // ✅ Con datos → tabla
    return (
        <table className="w-full border mt-6">
            <thead>
                <tr className="bg-gray-200">
                    <th className="p-2">Nombre</th>
                    <th className="p-2">CUIT</th>
                    <th className="p-2">Correo</th>
                    <th className="p-2">Teléfono</th>
                    <th className="p-2">Estado</th>
                    <th className="p-2">Notas</th>
                    <th className="p-2">Acciones</th>
                </tr>
            </thead>
            <tbody>
                {clients.map((client) => (
                    <tr key={client.id} className="border-t">
                        <td className="p-2">{client.name}</td>
                        <td className="p-2">{client.cuit}</td>
                        <td className="p-2">{client.email}</td>
                        <td className="p-2">{client.phone}</td>
                        <td className="p-2">{client.status}</td>
                        <td className="p-2">{client.notes}</td>
                        <td className="p-2 flex gap-2">
                            <button className="bg-yellow-500 text-white px-2 py-1 rounded"
                                onClick={() => handleEdit(client)}>
                                Editar
                            </button>
                            <button className="bg-red-600 text-white px-2 py-1 rounded"
                                onClick={() => handleDelete(client.id)}
                            >
                                Eliminar
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>

    );

}

export function useUser() {
    const [user, setUser] = useState<any>(null);

    useEffect(() => {
        supabase.auth.getUser().then(({ data }) => {
            setUser(data.user);
        });

        const { data: listener } = supabase.auth.onAuthStateChange(
            (_, session) => {
                setUser(session?.user || null);
            }
        );

        return () => {
            listener.subscription.unsubscribe();
        };
    }, []);

    return user;
}