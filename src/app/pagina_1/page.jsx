'use client'

import { useState } from 'react'
import { Pencil, Trash2, Plus, X } from 'lucide-react'

export default function CrudCards() {
  const [formulario, setFormulario] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
  })

  const [items, setItems] = useState([])

  const [modalOpen, setModalOpen] = useState(false)
  const [editandoId, setEditandoId] = useState(null)

  // Cambios del formulario
  const handleChange = (e) => {
    setFormulario({
      ...formulario,
      [e.target.name]: e.target.value,
    })
  }

  // Agregar item
  const agregarItem = () => {
    if (
      !formulario.nombre ||
      !formulario.descripcion ||
      !formulario.precio
    ) {
      return
    }

    const nuevoItem = {
      id: Date.now(),
      ...formulario,
    }

    setItems([...items, nuevoItem])

    setFormulario({
      nombre: '',
      descripcion: '',
      precio: '',
    })
  }

  // Eliminar
  const eliminarItem = (id) => {
    setItems(items.filter((item) => item.id !== id))
  }

  // Abrir modal editar
  const abrirModalEditar = (item) => {
    setFormulario(item)
    setEditandoId(item.id)
    setModalOpen(true)
  }

  // Guardar edición
  const guardarEdicion = () => {
    setItems(
      items.map((item) =>
        item.id === editandoId ? formulario : item
      )
    )

    setModalOpen(false)

    setFormulario({
      nombre: '',
      descripcion: '',
      precio: '',
    })

    setEditandoId(null)
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-6xl">
        {/* Titulo */}
        <h1 className="mb-8 text-4xl font-bold text-gray-800">
          CRUD con Tarjetas
        </h1>

        {/* Formulario */}
        <div className="mb-10 rounded-3xl bg-white p-6 shadow-lg">
          <h2 className="mb-5 text-2xl font-semibold">
            Añadir Producto
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            <input
              type="text"
              name="nombre"
              placeholder="Nombre"
              value={formulario.nombre}
              onChange={handleChange}
              className="rounded-2xl border p-3 outline-none focus:ring-2 focus:ring-black"
            />

            <input
              type="text"
              name="descripcion"
              placeholder="Descripción"
              value={formulario.descripcion}
              onChange={handleChange}
              className="rounded-2xl border p-3 outline-none focus:ring-2 focus:ring-black"
            />

            <input
              type="number"
              name="precio"
              placeholder="Precio"
              value={formulario.precio}
              onChange={handleChange}
              className="rounded-2xl border p-3 outline-none focus:ring-2 focus:ring-black"
            />
          </div>

          <button
            onClick={agregarItem}
            className="mt-5 flex items-center gap-2 rounded-2xl bg-black px-5 py-3 text-white transition hover:scale-105"
          >
            <Plus size={20} />
            Añadir
          </button>
        </div>

        {/* Tarjetas */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="rounded-3xl bg-white p-6 shadow-lg transition hover:-translate-y-1 hover:shadow-2xl"
            >
              <h2 className="text-2xl font-bold text-gray-800">
                {item.nombre}
              </h2>

              <p className="mt-3 text-gray-600">
                {item.descripcion}
              </p>

              <p className="mt-4 text-2xl font-semibold">
                € {item.precio}
              </p>

              <div className="mt-6 flex gap-3">
                {/* Editar */}
                <button
                  onClick={() => abrirModalEditar(item)}
                  className="flex items-center gap-2 rounded-2xl bg-yellow-400 px-4 py-2 font-medium text-black transition hover:scale-105"
                >
                  <Pencil size={18} />
                  Editar
                </button>

                {/* Eliminar */}
                <button
                  onClick={() => eliminarItem(item.id)}
                  className="flex items-center gap-2 rounded-2xl bg-red-500 px-4 py-2 font-medium text-white transition hover:scale-105"
                >
                  <Trash2 size={18} />
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            {/* Header */}
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                Editar Producto
              </h2>

              <button
                onClick={() => setModalOpen(false)}
                className="rounded-full p-2 hover:bg-gray-100"
              >
                <X />
              </button>
            </div>

            {/* Inputs */}
            <div className="space-y-4">
              <input
                type="text"
                name="nombre"
                placeholder="Nombre"
                value={formulario.nombre}
                onChange={handleChange}
                className="w-full rounded-2xl border p-3 outline-none focus:ring-2 focus:ring-black"
              />

              <input
                type="text"
                name="descripcion"
                placeholder="Descripción"
                value={formulario.descripcion}
                onChange={handleChange}
                className="w-full rounded-2xl border p-3 outline-none focus:ring-2 focus:ring-black"
              />

              <input
                type="number"
                name="precio"
                placeholder="Precio"
                value={formulario.precio}
                onChange={handleChange}
                className="w-full rounded-2xl border p-3 outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {/* Botones */}
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={() => setModalOpen(false)}
                className="rounded-2xl border px-5 py-3 transition hover:bg-gray-100"
              >
                Cancelar
              </button>

              <button
                onClick={guardarEdicion}
                className="rounded-2xl bg-black px-5 py-3 text-white transition hover:scale-105"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}