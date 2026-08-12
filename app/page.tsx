import Link from "next/link";

const solutions = [
  {
    number: "01",
    title: "Venda mais viagens",
    text: "Centralize produtos, fornecedores e oportunidades em uma experiência simples para sua equipe.",
  },
  {
    number: "02",
    title: "Opere com eficiência",
    text: "Compare ofertas, monte carrinhos e acompanhe cada reserva em um único ambiente.",
  },
  {
    number: "03",
    title: "Construa relacionamentos",
    text: "Organize clientes, leads e oportunidades para transformar atendimento em fidelização.",
  },
];

const benefits = [
  "Pesquisa de voos e hotéis",
  "Cotações profissionais",
  "Carrinho de viagem unificado",
  "Gestão de clientes e empresas",
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f7f9fc] text-[#10233f]">
      <header className="border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10233f] text-lg text-white">
              V
            </div>

            <div>
              <strong className="block text-lg tracking-tight">
                Voyage
              </strong>
              <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#159b98]">
                Travel platform
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#solucoes" className="hover:text-[#159b98]">
              Soluções
            </a>
            <a href="#beneficios" className="hover:text-[#159b98]">
              Benefícios
            </a>
            <a href="#contato" className="hover:text-[#159b98]">
              Fale conosco
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/login"
              className="hidden rounded-xl px-4 py-2.5 text-sm font-bold text-[#10233f] hover:bg-slate-100 sm:block"
            >
              Entrar
            </Link>

            <Link
              href="/login"
              className="rounded-xl bg-[#10233f] px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#10233f]/15 transition hover:bg-[#193a62]"
            >
              Começar agora
            </Link>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[#b8efeb]/50 blur-3xl" />
        <div className="absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[#dce6ff] blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#bce8e5] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#159b98] shadow-sm">
              ● Plataforma inteligente de turismo
            </div>

            <h1 className="max-w-3xl text-5xl font-bold leading-[1.04] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              Experiências que começam com uma{" "}
              <span className="text-[#159b98]">boa jornada.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              A Voyage conecta agências, empresas e viajantes em uma
              plataforma completa para pesquisar, vender e gerenciar viagens.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/login"
                className="rounded-xl bg-[#159b98] px-6 py-4 text-center text-sm font-bold text-white shadow-xl shadow-[#159b98]/20 transition hover:bg-[#108582]"
              >
                Explorar a plataforma →
              </Link>

              <a
                href="#solucoes"
                className="rounded-xl border border-slate-300 bg-white px-6 py-4 text-center text-sm font-bold text-[#10233f] transition hover:border-[#159b98]"
              >
                Conhecer soluções
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm text-slate-500">
              <span>✓ Operação centralizada</span>
              <span>✓ Mais produtividade</span>
              <span>✓ Visão completa do negócio</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-[#159b98]/20 to-[#10233f]/10 blur-2xl" />

            <div className="relative overflow-hidden rounded-[2rem] bg-[#10233f] p-5 shadow-2xl shadow-[#10233f]/25">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400">Visão geral</p>
                  <p className="mt-1 font-semibold text-white">
                    Operação da agência
                  </p>
                </div>

                <span className="rounded-full bg-[#159b98]/20 px-3 py-1 text-xs font-bold text-[#73e4dd]">
                  Ao vivo
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs text-slate-400">Reservas no mês</p>
                  <p className="mt-3 text-3xl font-bold text-white">128</p>
                  <p className="mt-2 text-xs text-[#73e4dd]">+18,4% este mês</p>
                </div>

                <div className="rounded-2xl bg-[#159b98] p-4">
                  <p className="text-xs text-white/70">Volume vendido</p>
                  <p className="mt-3 text-2xl font-bold text-white">
                    R$ 284k
                  </p>
                  <p className="mt-2 text-xs text-white/75">Meta atingida</p>
                </div>
              </div>

              <div className="mt-3 rounded-2xl bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold">Performance comercial</p>
                  <span className="text-xs font-semibold text-[#159b98]">
                    Últimos 6 meses
                  </span>
                </div>

                <div className="mt-6 flex h-32 items-end gap-3">
                  {[42, 55, 48, 72, 67, 94, 82, 100].map((height, index) => (
                    <div
                      key={index}
                      className="flex-1 rounded-t-lg bg-gradient-to-t from-[#159b98] to-[#78ddd7]"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>
              </div>

              <div className="mt-3 rounded-2xl bg-white/10 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-white">
                    Próximas viagens
                  </p>
                  <span className="text-xs text-slate-400">12 reservas</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="solucoes" className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#159b98]">
              Uma nova forma de operar
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Tudo o que sua operação precisa para crescer.
            </h2>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {solutions.map((solution) => (
              <article
                key={solution.number}
                className="rounded-3xl border border-slate-200 bg-[#f7f9fc] p-7 transition hover:-translate-y-1 hover:shadow-xl"
              >
                <span className="text-sm font-bold text-[#159b98]">
                  {solution.number}
                </span>

                <h3 className="mt-16 text-xl font-bold">
                  {solution.title}
                </h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {solution.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="beneficios" className="bg-[#10233f] py-24 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#73e4dd]">
              Feito para o turismo
            </p>

            <h2 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Menos ferramentas. Mais controle.
            </h2>

            <p className="mt-6 max-w-lg leading-8 text-slate-300">
              Da primeira cotação ao pós-venda, sua equipe trabalha com
              informação organizada e uma experiência consistente.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm font-semibold text-slate-200"
              >
                <span className="mr-3 text-[#73e4dd]">✓</span>
                {benefit}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contato" className="bg-[#f7f9fc] px-6 py-24 text-center">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#159b98]">
          Comece agora
        </p>

        <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-bold tracking-tight">
          Sua próxima grande viagem começa aqui.
        </h2>

        <Link
          href="/login"
          className="mt-8 inline-block rounded-xl bg-[#159b98] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-[#159b98]/20 hover:bg-[#108582]"
        >
          Acessar a Voyage →
        </Link>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-7 text-sm text-slate-500 sm:flex-row lg:px-8">
          <span>© 2026 Voyage Travel Platform</span>
          <span>Turismo inteligente para negócios em movimento.</span>
        </div>
      </footer>
    </main>
  );
}
