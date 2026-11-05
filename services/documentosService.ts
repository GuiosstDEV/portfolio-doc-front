
import { http } from "../lib/http";
import type { Documentos } from "../domain/documentos";
import axios from "axios";

export const documentosService = {
    cadastrar: async (documentos: Documentos): Promise<Documentos> => {
        try {
            console.log("Dados enviados:", documentos);

            const { data } = await http.post<Documentos>(
                "/documentos",
                documentos
            );

            return data;
        } catch (error) {
            if (axios.isAxiosError(error)) {
                console.error("URL:", error.config?.baseURL, error.config?.url);
                console.error("Status HTTP:", error.response?.status);
                console.error("Resposta do servidor:", error.response?.data);
            }

            throw error;
        }
    },
    listar: async (): Promise<Documentos[]> => {
        const { data } = await http.get<Documentos[]>("/documentos");
        return data;
    },
    buscarPorId: async (id: number | string): Promise<Documentos> => {
        const { data } = await http.get<Documentos>(`/documentos/${id}`);
        return data;
    },
    editar: async (id: number | string, documento: Documentos): Promise<Documentos> => {
        const { data } = await http.put<Documentos>(`/documentos/${id}`, documento);
        return data;
    },
    deletar: async (id: number | string): Promise<void> => {
        await http.delete(`/documentos/${id}`);
    },
};
