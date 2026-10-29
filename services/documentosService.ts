
import { http } from "../lib/http";
import { Documentos } from "../domain/documentos";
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
};

