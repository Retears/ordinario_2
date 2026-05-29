///// Aqui llamas a la base de datos con zustand

import { supabase } from "@/lib/dbSupabase";
import { create } from "zustand";
import { persist } from "zustand/middleware";


export const useCartas = create(persist(
    set => ({

    }),
    {
        name: "examen-ordinario"
    }
))