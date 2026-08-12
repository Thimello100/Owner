
import Link from "next/link";

export default function PrimeiroAcessoPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f7fa] px-6 py-10 text-[#10233f]">
      <section className="w-full max-w-lg rounded-[2rem] bg-white p-8 shadow-xl shadow-[#0b1f3a]/10 sm:p-10">
        <Link href="/" className="text-2xl font-black tracking-tight">
          Voa<span className="text-[#14b8a6]">rix</span>
        </Link>

        <p className="mt-10 text-sm font-bold uppercase tracking-[0.18em] text-[#14a89d]">
          Primeiro acesso
        </p>

        <h1 className="mt-3 text-3xl font-bold">
          Ative seu acesso corporativo
        </h1>

        <p className="mt-3 leading-7 text-slate-500">
          Use o e-mail corporativo e o código de convite recebido da sua
          empresa.
        </p>

        <form className="mt-8 space-y-5">
          <label className="block text-sm font-semibold">
            E-mail corporativo
            <input
              required
              type="email"
              placeholder="nome@empresa.com.br"
              className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-[#14b8a6] focus:ring-4 focus:ring-[#14b8a6]/10"
            />
          </label>

          <label className="block text-sm font-semibold">
            Código de convite
            <input
              required
              placeholder="Ex.: VOARIX-2026"
              className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-[#14b8a6] focus:ring-4 focus:ring-[#14b8a6]/10"
            />
          </label>

          <label className="block text-sm font-semibold">
            Criar senha
            <input
              required
              type="password"
              placeholder="Crie uma senha segura"
              className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-[#14b8a6] focus:ring-4 focus:ring-[#14b8a6]/10"
            />
          </label>

          <label className="block text-sm font-semibold">
            Confirmar senha
            <input
              required
              type="password"
              placeholder="Repita sua senha"
              className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-[#14b8a6] focus:ring-4 focus:ring-[#14b8a6]/10"
            />
          </label>

          <button
            type="submit"
            className="w-full rounded-2xl bg-[#0b1f3a] py-4 font-bold text-white transition hover:bg-[#123b5d]"
          >
            Ativar acesso
          </button>
        </form>

        <Link
          href="/solicitar-acesso"
          className="mt-6 block text-center text-sm font-bold text-[#119b92]"
        >
          Minha empresa ainda não possui cadastro
        </Link>

        <Link
          href="/login"
          className="mt-4 block text-center text-sm text-slate-500 hover:text-[#0b1f3a]"
        >
          ← Voltar para o login
        </Link>
      </section>
    </main>
  );
}