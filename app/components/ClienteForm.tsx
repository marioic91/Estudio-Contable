"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function ClienteForm({ onSuccess }: any) {
    const [form, setForm] = useState({
        name: "",
        cuit: "",
        type: "",
        email: "",
        phone: "",
        status: "",
        notes: "",
    });
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: any) => {
        e.preventDefault();

        const { error } = await supabase.from("clients").insert([form]);

        if (error) {
            alert("Error: " + error.message);
        } else {
            alert("Cliente agregado!");

            if (onSuccess) onSuccess(); // 🔥 clave
        }
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-lg mx-auto p-6 bg-white rounded shadow space-y-4">
            <h2 className="text-2xl font-bold mb-4">Agregar Cliente</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Nombre"
                    className="border rounded px-3 py-2 w-full"
                    required
                />
                <input
                    name="cuit"
                    value={form.cuit}
                    onChange={handleChange}
                    placeholder="CUIT"
                    className="border rounded px-3 py-2 w-full"
                    required
                />
                <input
                    name="type"
                    value={form.type}
                    onChange={handleChange}
                    placeholder="Tipo"
                    className="border rounded px-3 py-2 w-full"
                />
                <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Correo electrónico"
                    type="email"
                    className="border rounded px-3 py-2 w-full"
                />
                <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Teléfono"
                    className="border rounded px-3 py-2 w-full"
                />
                <input
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    placeholder="Estado"
                    className="border rounded px-3 py-2 w-full"
                />
            </div>
            <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                placeholder="Notas"
                className="border rounded px-3 py-2 w-full"
                rows={3}
            />
            <button type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                disabled={loading}>

                {loading ? "Guardando..." : "Agregar Cliente"}

            </button>
            {success && <p className="text-green-600">Cliente agregado correctamente.</p>}
            {error && <p className="text-red-600">Error: {error}</p>}
        </form>
    );
}
