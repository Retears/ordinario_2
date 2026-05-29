"use client"


export default function Formulario() {
    return (
        <>

        ///esto es el formulario y el map para leer pero recuerda cambiar los name y values en el form en los inputs 
            {/* <div className="flex justify-center items-center mt-12  ">
                <section className="flex flex-col gap-2.5">
                    <article>
                        <form onSubmit={handleSubmit} className="flex flex-col gap-3 max-w-md">
                            <input
                                type="text"
                                name="titulo" // importante
                                placeholder="Título"
                                value={formData.titulo} // importante
                                onChange={handleChange} // accion funcion
                                className="border p-2 rounded"
                                required
                            />

                            <textarea
                                name="descripcion"
                                placeholder="Descripción"
                                value={formData.descripcion}
                                onChange={handleChange}
                                className="border p-2 rounded"
                                rows={4}
                                required
                            />
                            <button type="submit" className="bg-amber-600">Enviar</button>
                        </form>
                    </article>

                    {
                        tareas.length > 0 ?
                            tareas.map((tarea) =>
                                <article key={tarea.id} className="bg-gray-50 rounded-2xl border-2 p-2.5 shadow-2xl">
                                    <h1>{tarea.titulo}</h1>
                                    <p>{tarea.descripcion}</p>
                                    <button key={tarea.id} className="bg-amber-400" onClick={() => eliminar(tarea.id, tarea.titulo)} > Eliminar</button>
                                </article>

                            )
                            : <h1>No hay datos</h1>
                    }
                </section>



            </div> */}

        </>
    )
}