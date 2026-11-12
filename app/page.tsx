"use client"

import { useEffect, useState } from "react";
import { documentosService } from "../services/documentosService";
import { useRouter } from "next/navigation";

export default function DocumentosLista() {
    const [documentos, setDocumentos] = useState<any[]>([]);

    const router = useRouter();

    useEffect(() => { carregar() }, []);

    const carregar = async () => {
        try {
            const lista = await documentosService.listar();
            setDocumentos(lista);
            console.log(lista);
        } catch (e) {
            console.log("Erro ao carregar documentos:", e);
        }
    }
    const cadastrar = async () => {
        router.push("/cadastro");
    }

    const editar = async (id: number) => {
        router.push(`/edicao?/${id}`);
    }

    const deletar = async () => {
        const acao = confirm("Deseja realmente excluir este documento?");
        if (!acao) return;
        try {
            await documentosService.deletar(id);
            await carregar();
        } catch (e) {
            console.log("Erro ao deletar documento:", e);

        }
    }


    return (
        <div className="mx-auto w-4/5 overflow-x-auto bg-white rounded-2xl shadow-md m-5">
            <h1 className="mx-auto text-1 mb-5 text-center font-bold font-bold">Lista de Documentos</h1>
            <button onClick={cadastrar}
                className="block ml-auto mb-2 bg-green-700 hover:bg-green-300
         text-white font-semibold rounded-lg px-4 py-2 transition">
                Cadastrar
            </button>
            <table className="min-w-full divide-y divide-gray-600">
                <thead className="bg-gray-100">
                    <tr>
                        <th className="px-4 py-3 text-left-sm font-semibold text-gray-700">id</th>
                        <th className="px-4 py-3 text-left-sm font-semibold text-gray-700">Nome</th>
                        <th className="px-4 py-3 text-left-sm font-semibold text-gray-700">Descrição</th>
                        <th className="px-4 py-3 text-left-sm font-semibold text-gray-700">tipo</th>
                        <th className="px-4 py-3 text-left-sm font-semibold text-gray-700">Caminho</th>
                        <th className="px-4 py-3 text-left-sm font-semibold text-gray-700">Ação</th>
                    </tr>
                </thead>
                <tbody divide-y divide-gray-200>
                    {documentos.map((m) => (

                        <tr key={m.id}>
                            <td>{m.id}</td>
                            <td>{m.nome}</td>
                            <td>{m.descricao}</td>
                            <td>{m.tipo}</td>
                            <td>{m.tamanho}</td>
                            <td>{m.caminho}</td>

                            <td>
                                <button onClick = {()=>editar(m.id)}>EDITAR </button>
                                <button onClick = {()=deletar(m.id)}> EXLUIR</button>

                            </td>
                        </tr>

                    ))}

                </tbody>

            </table>
        </div>
    )

}