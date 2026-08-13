"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

export default function SolicitarAcessoPage() {
  const [enviado, setEnviado] = useState(false);

  function enviarSolicitacao(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setEnviado(true);
  }

  if (enviado) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f5f7fa] px-6">
        <section className="w-full max-w-lg rounded-[2rem] bg-white p-10 text-center shadow-xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#dff8f5] text-2xl text-[#119b92]">
            ✓
          </div>

          <h1 className="mt-6 text-3xl font-bold text-[#10233f]">
            Solicitação recebida
          </h1>

          <p className="mt-4 leading-7 text-slate-500">
            Nossa equipe analisará os dados da empresa e entrará em contato
            para apresentar a proposta e o contrato de prestação de serviços.
          </p>

          <Link
            href="/login"
            className="mt-8 inline-block rounded-xl bg-[#0b1f3a] px-6 py-3 font-bold text-white"
          >
            Voltar para o login
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f5f7fa] px-6 py-10 text-[#10233f]">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-2xl font-black tracking-tight">
          Voa<span className="text-[#14b8a6]">rix</span>
        </Link>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <section className="rounded-[2rem] bg-[#0b1f3a] p-8 text-white">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#78e5dc]">
              Cadastro corporativo
            </p>

            <h1 className="mt-5 text-4xl font-bold leading-tight">
              Cadastre sua empresa na Voarix.
            </h1>

            <p className="mt-5 leading-7 text-slate-300">
              Após a análise dos dados, nossa equipe apresentará as condições
              comerciais e o contrato de prestação de serviço.
            </p>

            <div className="mt-8 space-y-3 text-sm text-slate-200">
              <p>✓ Análise do perfil da empresa</p>
              <p>✓ Proposta comercial transparente</p>
              <p>✓ Contrato de prestação de serviços</p>
              <p>✓ Liberação de usuários e colaboradores</p>
            </div>
          </section>

          <section className="rounded-[2rem] bg-white p-7 shadow-xl shadow-[#0b1f3a]/10 sm:p-10">
            <h2 className="text-2xl font-bold">Dados da empresa</h2>

            <p className="mt-2 text-sm text-slate-500">
              Preencha os dados iniciais para começar o atendimento comercial.
            </p>

            <form onSubmit={enviarSolicitacao} className="mt-8 space-y-5">
              <label className="block text-sm font-semibold">
                Razão social
                <input
                  required
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none focus:border-[#14b8a6]"
                />
              </label>

              <label className="block text-sm font-semibold">
                Nome fantasia
                <input
                  required
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none focus:border-[#14b8a6]"
                />
              </label>

              <label className="block text-sm font-semibold">
                CNPJ
                <input
                  required
                  placeholder="00.000.000/0000-00"
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none focus:border-[#14b8a6]"
                />
              </label>

              <label className="block text-sm font-semibold">
                Nome do responsável
                <input
                  required
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none focus:border-[#14b8a6]"
                />
              </label>

              <label className="block text-sm font-semibold">
                E-mail corporativo
                <input
                  required
                  type="email"
                  placeholder="responsavel@empresa.com.br"
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none focus:border-[#14b8a6]"
                />
              </label>

              <label htmlFor="telefone" className="block text-sm font-semibold">
                Telefone
              </label>

              <input
                id="telefone"
                name="telefone"
                required
                type="tel"
                inputMode="tel"
                placeholder="(00) 00000-0000"
                className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none focus:border-[#14b8a6]"
              />
              <label className="block text-sm font-semibold">
  Quantidade de colaboradores
  <select
    required
    defaultValue=""
    className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-[#14b8a6] focus:ring-4 focus:ring-[#14b8a6]/10"
  >
    <option value="" disabled>
      Selecione uma faixa
    </option>
    <option value="1-10">1 a 10 colaboradores</option>
    <option value="11-50">11 a 50 colaboradores</option>
    <option value="51-200">51 a 200 colaboradores</option>
    <option value="201-500">201 a 500 colaboradores</option>
    <option value="501-1000">501 a 1.000 colaboradores</option>
    <option value="1000+">Mais de 1.000 colaboradores</option>
  </select>

  <span className="mt-2 block text-xs font-normal text-slate-500">
    Essa informação nos ajuda a preparar a melhor proposta para sua empresa.
  </span>
</label>

              <label className="flex items-start gap-3 text-sm leading-6 text-slate-600">
                <input required type="checkbox" className="mt-1" />
                Aceito receber contato para avaliação, proposta e contrato de
                prestação de serviço.
              </label>

              <button
                type="submit"
                className="w-full rounded-2xl bg-[#14b8a6] py-4 font-bold text-white transition hover:bg-[#0d958d]"
              >
                Solicitar cadastro da empresa
              </button>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}
