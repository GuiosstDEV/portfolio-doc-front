"use client"

import { useState } from "react";
import { documentosService } from "@/services/documentosService";
import { Documentos } from "@/domain/documentos";

export default function CadastroPage() {
    const [nome, setNome] = useState("");
    const [descricao, setDescricao] = useState("");
    const [tipo, setTipo] = useState("");
    const [documentos, setDocumentos] = useState<Documentos[]>([]);

    async function cadastrarDocumentos(e: React.FormEvent) {
        e.preventDefault();

        const documento: Documentos = {
            nome,
            descricao,
            tipo,
            caminho: "",
        };
} 
        return (

            <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 px-4 py-12">
                <h1 className="mb-2 w-full max-w-lg text-3xl font-bold tracking-tight text-slate-900">Cadastro de Documentos</h1>
                <input placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} className="w-full max-w-lg rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20" />
                <input placeholder="Descrição" value={descricao} onChange={(e) => setDescricao(e.target.value)} className="w-full max-w-lg rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20" />
                <input placeholder="Tipo" value={tipo} onChange={(e) => setTipo(e.target.value)} className="w-full max-w-lg rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20" />
                <input placeholder="Caminho" value={documentos.map(doc => doc.caminho).join(", ")} readOnly className="w-full max-w-lg rounded-md border border-slate-200 bg-slate-100 px-4 py-3 text-slate-500 shadow-sm outline-none" />

                
                <form onSubmit={cadastrarDocumentos} className="w-full max-w-lg">
                    <button type="submit" className="w-full max-w-lg rounded-md bg-blue-700 px-4 py-3 font-semibold text-white transition hover:bg-blue-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2">Cadastrar</button>
                </form>
                
            </main>

        )
    }

