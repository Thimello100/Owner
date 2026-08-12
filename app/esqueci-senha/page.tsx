import Link from "next/link";

export default function EsqueciSenhaPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f5f7fa] px-6">
      <section className="w-full max-w-md rounded-[2rem] bg-white p-8 shadow-xl">
        <Link href="/" className="text-2xl font-black">
          Voa<span className="text-[#14b8a6]">rix</span>
        </Link>

        <h1 className="mt-10 text-3xl font-bold text-[#10233f]">
          Recuperar acesso
        </h1>

        <p className="mt-3 leading-7 text-slate-500">
          Informe seu e-mail corporativo para receber as instruções.
        </p>

        <form className="mt-8 space-y-5">
          <input
            required
            type="email"
            placeholder="nome@empresa.com.br"
            className="h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none focus:border-[#14b8a6]"
          />

          <button
            type="submit"
            className="w-full rounded-xl bg-[#0b1f3a] py-4 font-bold text-white"
          >
            Enviar instruções
          </button>
        </form>

        <Link
          href="/login"
          className="mt-6 block text-center text-sm font-bold text-[#119b92]"
        >
          ← Voltar para o login
        </Link>
      </section>
    </main>
  );
}
