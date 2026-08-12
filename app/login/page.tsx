import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-[#f5f7fa] text-[#10233f]">
      <div className="grid min-h-screen lg:grid-cols-2">
        <section className="hidden bg-[#0b1f3a] p-12 text-white lg:flex lg:flex-col lg:justify-between">
          <Link href="/" className="text-3xl font-black tracking-tight">
            Voa<span className="text-[#67e8df]">rix</span>
          </Link>

          <div className="max-w-lg">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#67e8df]">
              Plataforma corporativa
            </p>

            <h1 className="mt-5 text-5xl font-bold leading-tight">
              Viagens mais simples para empresas em movimento.
            </h1>

            <p className="mt-6 text-lg leading-8 text-slate-300">
              Centralize reservas, aprovações, políticas de viagem e despesas
              em uma única plataforma.
            </p>

            <div className="mt-8 space-y-3 text-sm text-slate-200">
              <p>✓ Gestão de viagens corporativas</p>
              <p>✓ Aprovações rápidas e rastreáveis</p>
              <p>✓ Controle de despesas e reembolsos</p>
            </div>
          </div>

          <p className="text-sm text-slate-400">
            Gestão inteligente de viagens.
          </p>
        </section>

        <section className="flex items-center justify-center px-6 py-12">
          <div className="w-full max-w-md">
            <Link
              href="/"
              className="mb-10 block text-2xl font-black tracking-tight lg:hidden"
            >
              Voa<span className="text-[#14b8a6]">rix</span>
            </Link>

            <div className="mb-8">
              <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#119b92]">
                Área corporativa
              </p>

              <h2 className="mt-3 text-4xl font-bold tracking-tight">
                Acesse sua conta
              </h2>

              <p className="mt-3 leading-7 text-slate-500">
                Entre para gerenciar as viagens da sua empresa.
              </p>
            </div>

            <form className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-xl shadow-[#0b1f3a]/10 sm:p-9">
              <label className="block text-sm font-semibold">
                E-mail corporativo
                <input
                  required
                  type="email"
                  placeholder="nome@empresa.com.br"
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-[#14b8a6] focus:ring-4 focus:ring-[#14b8a6]/10"
                />
              </label>

              <label className="mt-5 block text-sm font-semibold">
                Senha
                <input
                  required
                  type="password"
                  placeholder="Digite sua senha"
                  className="mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-[#14b8a6] focus:ring-4 focus:ring-[#14b8a6]/10"
                />
              </label>

              <div className="mt-3 text-right">
                <Link
                  href="/esqueci-senha"
                  className="text-sm font-bold text-[#119b92] hover:text-[#0b1f3a]"
                >
                  Esqueci minha senha
                </Link>
              </div>

              <button
                type="submit"
                className="mt-6 h-12 w-full rounded-xl bg-[#0b1f3a] font-bold text-white transition hover:bg-[#123b5d]"
              >
                Entrar na plataforma
              </button>
            </form>

            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm">
              <p className="text-sm font-semibold text-slate-600">
                Ainda não possui acesso?
              </p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Link
                  href="/primeiro-acesso"
                  className="rounded-xl border border-[#14b8a6] px-4 py-3 text-sm font-bold text-[#119b92] transition hover:bg-[#effcfb]"
                >
                  Primeiro acesso
                </Link>

                <Link
                  href="/solicitar-acesso"
                  className="rounded-xl bg-[#14b8a6] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#0d958d]"
                >
                  Cadastrar empresa
                </Link>
              </div>
            </div>

            <Link
              href="/"
              className="mt-7 block text-center text-sm font-semibold text-slate-500 hover:text-[#119b92]"
            >
              ← Voltar para o site
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
