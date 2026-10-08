import {http} from "../lib/http";
import { Documentos } from "../domain/documentos";  

export const documentosService = {

    cadastrar: async (documentos: Documentos): Promise<Documentos> => {
        const {data} = await http.post<Documentos>("/documentos", documentos);
        return data;
    }
};

