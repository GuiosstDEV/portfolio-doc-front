"use client"

import { useState } from "react";
import type { FormEvent } from "react";
import { documentosService } from "@/services/documentosService";
import type { Documentos } from "@/domain/documentos";
import { http } from "@/lib/http";

export default function CadastroPage() {
    const [nome, setNome] = useState("");
    const [descricao, setDescricao] = useState("");
    const [tipo, setTipo] = useState("");
    const [documentos, setDocumentos] = useState<Documentos[]>([]);
    const [mensagem, setMensagem] = useState("");
    const [enviando, setEnviando] = useState(false);

    async function cadastrarDocumentos(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setMensagem("");
        setEnviando(true);

        const documento: Documentos = {
            nome,
            descricao,
            tipo,
            caminho: "caminho/do/documento", // Adicione o valor adequado para o caminho do documento
            tamanho: "0" // Adicione o valor adequado para o tamanho do documento
        };

        try {
            const documentoCadastrado = await documentosService.cadastrar(documento);
            setDocumentos((documentosAtuais) => [...documentosAtuais, documentoCadastrado]);
            setNome("");
            setDescricao("");
            setTipo("");
            setMensagem("Documento cadastrado com sucesso.");
        } catch (error) {
            setMensagem(
                error instanceof Error
                    ? `Não foi possível cadastrar o documento: ${error.message}`
                    : "Não foi possível cadastrar o documento."
            );
        } finally {
            setEnviando(false);
        }
    }
    return (

        <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 px-4 py-12">
            <h1 className="mb-2 w-full max-w-lg text-3xl font-bold tracking-tight text-slate-900">Cadastro de Documentos</h1>

            <form onSubmit={cadastrarDocumentos} className="w-full max-w-lg">
                <input placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} required className="w-full max-w-lg rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20" />
                <input placeholder="Descrição" value={descricao} onChange={(e) => setDescricao(e.target.value)} required className="w-full max-w-lg rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20" />
                <input placeholder="Tipo" value={tipo} onChange={(e) => setTipo(e.target.value)} required className="w-full max-w-lg rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20" />
                <input placeholder="Caminho" value={documentos.map(doc => doc.caminho).join(", ")} readOnly className="w-full max-w-lg rounded-md border border-slate-200 bg-slate-100 px-4 py-3 text-slate-500 shadow-sm outline-none" />
                <input placeholder="Caminho" value={documentos.map(doc => doc.tamanho).join(", ")} readOnly className="w-full max-w-lg rounded-md border border-slate-200 bg-slate-100 px-4 py-3 text-slate-500 shadow-sm outline-none" />

                {mensagem && (
                    <p role="status" className="my-3 text-sm text-slate-700">
                        {mensagem}
                    </p>
                )}

                <button type="submit" disabled={enviando} className="w-full max-w-lg rounded-md bg-blue-700 px-4 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2">
                    {enviando ? "Cadastrando..." : "Cadastrar"}
                </button>
            </form>



        </main>


    )
  
}
