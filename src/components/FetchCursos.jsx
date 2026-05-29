"use client";

import { useCursos, useCursos } from "@/store/useEstado";
import { useState } from "react";

export default function FetchCursos() {

    const favoritos = useCursos(state => state.cursos_favoritos)
    const agregarCursos = useCursos(state => state.agregarCursos)
    const eliminarCursos = useCursos(state => state.eliminarCursos)



    const handleSubmit = (e) =>
        e.preventDefault();
        agregarCursos()


    return (
        <div>
            <div>
                {
                    favoritos.map((t) => {
                        <ul key={t.id} ><li>{t.nombre}</li></ul>
                    })
                }
            </div>

            <div>
                <form
                    onSubmit={handleSubmit}
                    className="max-w-md mx-auto bg-white p-6 rounded-2xl shadow-md border border-gray-200 space-y-4"
                >

                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Título
                    </label>

                    <input
                        type="text"
                        name="nombre"
                        placeholder="Ej: Terminar proyecto"
                        value={formData.titulo}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                        required
                    />
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white font-medium py-2.5 rounded-lg hover:bg-blue-700 active:scale-[0.98] transition"
                    >
                        Añadir tarea
                    </button>

                </form>
            </div>
        </div>
    )
}