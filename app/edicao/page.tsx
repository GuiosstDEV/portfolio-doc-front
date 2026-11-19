"use client"

import { useEffect, useState } from "react";
import { documentosService } from "@/services/documentosService";
import { Documentos } from "@/domain/documentos";
import { useSearchParams } from "next/navigation";



export default function EditarPage() {
    const [nome, setNome] = useState("");
    const [descricao, setDescricao] = useState("");
    const [tipo, setTipo] = useState("");
    const [tamanho, setTamanho] = useState("");
    const [caminho, setCaminho] = useState("");
    const [mensagem, setMensagem] = useState("");
    const [enviando, setEnviando] = useState(false);

    const searchParams = useSearchParams();
    const id = Number(searchParams.get("id"));


    useEffect(() => {
        carregar()
    }, [])

    async function editar(e: React.FormEvent) {
        e.preventDefault();
        setMensagem("");
        setEnviando(true);

        const documentos: Documentos = {
            nome,
            descricao,
            tipo,
            caminho,
            tamanho
        };
        try {
            await documentosService.editar(id, documentos);
            setMensagem("Documento editado com sucesso!");
            setNome("");
            setDescricao("");
            setTipo("");
            setCaminho("");
            setTamanho("");
        } catch (e:any) {
            console.log(e?.message);
            setMensagem("Erro ao editar documento.");
        } finally {
            setEnviando(false);
        }
    }

    async function carregar() 
    {
        try {
            const documento = await documentosService.buscarPorId(id);
            setNome(documento.nome);
            setDescricao(documento.descricao);
            setTipo(documento.tipo);
            setCaminho(documento.caminho);
            setTamanho(documento.tamanho);
        } catch (e:any) {
            console.log(e?.message);
            setMensagem("Erro ao carregar documento.");
        }

    }

    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 px-4 py-12">
            <h1 className="mb-2 w-full max-w-lg text-3xl font-bold tracking-tight text-slate-900">Editar Documentos</h1>

            <form onSubmit={editar} className="w-full max-w-lg">
                <input placeholder="Nome" value={nome} onChange={(e) => setNome(e.target.value)} required className="w-full max-w-lg rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20" />
                <input placeholder="Descrição" value={descricao} onChange={(e) => setDescricao(e.target.value)} required className="w-full max-w-lg rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20" />
                <input placeholder="Tipo" value={tipo} onChange={(e) => setTipo(e.target.value)} required className="w-full max-w-lg rounded-md border border-slate-300 bg-white px-4 py-3 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20" />
                <input placeholder="Caminho" value={caminho} readOnly className="w-full max-w-lg rounded-md border border-slate-200 bg-slate-100 px-4 py-3 text-slate-500 shadow-sm outline-none" />
                <input placeholder="Tamanho" value={tamanho} readOnly className="w-full max-w-lg rounded-md border border-slate-200 bg-slate-100 px-4 py-3 text-slate-500 shadow-sm outline-none" />

                {mensagem && (
                    <p role="status" className="my-3 text-sm text-slate-700">
                        {mensagem}
                    </p>
                )}

                <button type="submit" disabled={enviando} className="w-full max-w-lg rounded-md bg-blue-700 px-4 py-3 font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2">
                    {enviando ? "Editando..." : "Editar"}
                </button>
            </form>



        </main>

    )



















}