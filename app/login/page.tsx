"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  function entrar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email || !senha) {
      setErro("Preencha seu e-mail e sua senha.");
      return;
    }

    setErro(
      "A autenticação será conectada ao backend na próxima etapa.",
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f9fc] px-6 py-12">
      <div className="w-full max-w-md">
        <Link href="/" className="mb-8 block text-center">
          <span className="text-3xl font-bold text-[#10233f]">
            Voyage
          </span>
          <span className="mt-1 block text-xs font-bold uppercase tracking-[0.18em] text-[#159b98]">
            Travel platform
          </span>
        </Link>

        <form
          onSubmit={entrar}
          className="rounded-3xl border border-slate-200 bg-white p-8 shadow-xl shadow-[#10233f]/10"
        >
          <h1 className="text-2xl font-bold text-[#10233f]">
            Acesse sua conta
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Entre para gerenciar sua operação de turismo.
          </p>

          {erro && (
            <div className="mt-5 rounded-xl bg-amber-50 p-3 text-sm text-amber-700">
              {erro}
            </div>
          )}

          <label className="mt-6 block text-sm font-semibold text-slate-700">
            E-mail
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="seu@email.com"
              className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none focus:border-[#159b98] focus:ring-4 focus:ring-[#159b98]/10"
            />
          </label>

          <label className="mt-5 block text-sm font-semibold text-slate-700">
            Senha
            <input
              type="password"
              value={senha}
              onChange={(event) => setSenha(event.target.value)}
              placeholder="Digite sua senha"
              className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none focus:border-[#159b98] focus:ring-4 focus:ring-[#159b98]/10"
            />
          </label>

          <button
            type="submit"
            className="mt-7 h-12 w-full rounded-xl bg-[#10233f] font-bold text-white hover:bg-[#193a62]"
          >
            Entrar na plataforma
          </button>

          <Link
            href="/"
            className="mt-6 block text-center text-sm font-semibold text-[#159b98]"
          >
            Voltar para o site
          </Link>
        </form>
      </div>
    </main>
  );
}
