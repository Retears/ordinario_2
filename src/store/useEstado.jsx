///// Aqui llamas a la base de datos con zustand


import { create } from "zustand";
import { persist } from "zustand/middleware";


export const useCursos = create(persist(
    set => ({
        cursos_favoritos: [
            {id: 1 , nombre: "matematica"},
            {id: 2, nombre: "fisica"},
        ],

        agregarCursos : (curso) => {
            set((estado) => ({
                cursos_favoritos : [...estado.cursos_favoritos, curso ]
            }))
        },

        eliminarCurso : (id) => {
            set((estado) =>  ({
                cursos_favoritos : estado.cursos_favoritos.filter(idLista => idLista != id)
            }))
        }


    }),


    {
        name: "examen-ordinario"
    }
))