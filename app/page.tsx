import Link from "next/link";

const solutions = [
  {
    number: "01",
    title: "Venda mais viagens",
    text: "Centralize produtos, fornecedores e oportunidades para sua equipe vender com mais agilidade.",
  },
  {
    number: "02",
    title: "Opere com eficiência",
    text: "Compare ofertas, monte cotações e acompanhe cada reserva em um único ambiente.",
  },
  {
    number: "03",
    title: "Fortaleça relacionamentos",
    text: "Organize clientes, empresas e oportunidades para transformar atendimento em fidelização.",
  },
];

const benefits = [
  "Pesquisa de voos e hotéis",
  "Cotações profissionais",
  "Carrinho de viagem unificado",
  "Gestão de clientes e empresas",
];

const metrics = [
  {
    label: "Reservas no mês",
    value: "128",
    detail: "+18,4% este mês",
  },
  {
    label: "Volume vendido",
    value: "R$ 284k",
    detail: "Meta acompanhada",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f7f9fc] text-[#10233f]">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link
            href="/"
            className="flex items-center gap-3"
            aria-label="Voarix - página inicial"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#10233f] text-xl font-black text-white">
              V
            </span>

            <span>
              <strong className="block text-lg font-bold tracking-tight">
                Voarix
              </strong>

              <span className="block text-[10px] font-semibold uppercase tracking-[0.18em] text-[#0d7774]">
                Travel intelligence
              </span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex"
            aria-label="Navegação principal"
          >
            <a
              href="#plataforma"
              className="transition-colors hover:text-[#0d7774]"
            >
              Plataforma
            </a>

            <a
              href="#solucoes"
              className="transition-colors hover:text-[#0d7774]"
            >
              Soluções
            </a>

            <a
              href="#beneficios"
              className="transition-colors hover:text-[#0d7774]"
            >
              Benefícios
            </a>

            <a
              href="#contato"
              className="transition-colors hover:text-[#0d7774]"
            >
              Contato
            </a>
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <Link
              href="/login"
              className="rounded-xl px-4 py-2.5 text-sm font-bold text-[#10233f] transition hover:bg-slate-100"
            >
              Entrar
            </Link>

            <Link
              href="/solicitar-acesso"
              className="rounded-xl bg-[#159b98] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#159b98]/25 transition hover:bg-[#0d7774] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#159b98]/30"
            >
              Solicitar acesso
            </Link>
          </div>

          <details className="relative sm:hidden">
            <summary className="cursor-pointer list-none rounded-xl bg-[#10233f] px-4 py-2.5 text-sm font-bold text-white">
              Menu
            </summary>

            <div className="absolute right-0 top-14 w-56 rounded-2xl border border-slate-200 bg-white p-3 shadow-xl">
              <nav
                className="flex flex-col gap-1 text-sm font-semibold text-[#10233f]"
                aria-label="Navegação mobile"
              >
                <a
                  href="#plataforma"
                  className="rounded-lg px-3 py-3 hover:bg-slate-100"
                >
                  Plataforma
                </a>

                <a
                  href="#solucoes"
                  className="rounded-lg px-3 py-3 hover:bg-slate-100"
                >
                  Soluções
                </a>

                <a
                  href="#beneficios"
                  className="rounded-lg px-3 py-3 hover:bg-slate-100"
                >
                  Benefícios
                </a>

                <a
                  href="#contato"
                  className="rounded-lg px-3 py-3 hover:bg-slate-100"
                >
                  Contato
                </a>

                <Link
                  href="/login"
                  className="mt-2 rounded-lg border border-slate-200 px-3 py-3 hover:bg-slate-100"
                >
                  Entrar
                </Link>

                <Link
                  href="/solicitar-acesso"
                  className="rounded-lg bg-[#159b98] px-3 py-3 text-white hover:bg-[#0d7774]"
                >
                  Solicitar acesso
                </Link>
              </nav>
            </div>
          </details>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div
          className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-[#b8efeb]/50 blur-3xl"
          aria-hidden="true"
        />

        <div
          className="absolute -left-40 bottom-0 h-[420px] w-[420px] rounded-full bg-[#dce6ff] blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#bce8e5] bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#0d7774] shadow-sm">
              <span aria-hidden="true">●</span>
              Plataforma inteligente de turismo
            </div>

            <h1 className="max-w-3xl text-5xl font-bold leading-[1.04] tracking-[-0.04em] sm:text-6xl lg:text-7xl">
              Conectando frentes.{" "}
              <span className="text-[#0d7774]">Simplificando rotas.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              A Voarix conecta agências, empresas e viajantes em uma plataforma
              completa para pesquisar, vender e gerenciar viagens.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="#plataforma"
                className="rounded-xl !bg-[#10233f] px-6 py-4 text-center text-sm font-bold !text-white shadow-xl shadow-[#10233f]/20 transition hover:!bg-[#193a62] hover:!text-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#10233f]/25"
              >
                Ver como funciona
              </a>

              <Link
                href="/solicitar-acesso"
                className="rounded-xl border-2 border-[#159b98] bg-white px-6 py-4 text-center text-sm font-bold text-[#0d7774] transition hover:bg-[#e9fbfa] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#159b98]/25"
              >
                Solicitar acesso
              </Link>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 text-sm text-slate-500">
              <span>✓ Operação centralizada</span>
              <span>✓ Mais produtividade</span>
              <span>✓ Visão completa do negócio</span>
            </div>
          </div>

          <div id="plataforma" className="relative scroll-mt-28">
            <div
              className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-[#159b98]/20 to-[#10233f]/10 blur-2xl"
              aria-hidden="true"
            />

            <div className="relative overflow-hidden rounded-[2rem] bg-[#10233f] p-5 shadow-2xl shadow-[#10233f]/25">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400">Visão geral</p>

                  <p className="mt-1 font-semibold text-white">
                    Operação da agência
                  </p>
                </div>

                <span className="rounded-full bg-[#159b98]/20 px-3 py-1 text-xs font-bold text-[#73e4dd]">
                  Ambiente demo
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {metrics.map((metric, index) => (
                  <div
                    key={metric.label}
                    className={`rounded-2xl p-4 ${
                      index === 1 ? "bg-[#159b98]" : "bg-white/10"
                    }`}
                  >
                    <p
                      className={`text-xs ${
                        index === 1 ? "text-white/80" : "text-slate-400"
                      }`}
                    >
                      {metric.label}
                    </p>

                    <p className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                      {metric.value}
                    </p>

                    <p
                      className={`mt-2 text-xs ${
                        index === 1 ? "text-white/90" : "text-[#73e4dd]"
                      }`}
                    >
                      {metric.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-3 rounded-2xl bg-white p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold">Performance comercial</p>

                  <span className="text-xs font-semibold text-[#0d7774]">
                    Últimos meses
                  </span>
                </div>

                <div className="mt-6 flex h-32 items-end gap-3">
                  {[42, 55, 48, 72, 67, 94, 82, 100].map((height, index) => (
                    <div
                      key={index}
                      className="flex-1 rounded-t-lg bg-gradient-to-t from-[#159b98] to-[#78ddd7]"
                      style={{ height: `${height}%` }}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>

              <div className="mt-3 rounded-2xl bg-white/10 p-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-white">
                    Próximas viagens
                  </p>

                  <span className="text-xs text-slate-400">
                    Tudo organizado
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="solucoes" className="scroll-mt-20 bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#0d7774]">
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
                <span className="text-sm font-bold text-[#0d7774]">
                  {solution.number}
                </span>

                <h3 className="mt-16 text-xl font-bold">{solution.title}</h3>

                <p className="mt-3 leading-7 text-slate-600">
                  {solution.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="beneficios"
        className="scroll-mt-20 bg-[#10233f] py-24 text-white"
      >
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
                <span className="mr-3 text-[#73e4dd]" aria-hidden="true">
                  ✓
                </span>

                {benefit}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contato"
        className="scroll-mt-20 bg-[#f7f9fc] px-6 py-24 text-center"
      >
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#0d7774]">
          Próximo passo
        </p>

        <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-bold tracking-tight">
          Simplifique a operação da sua empresa.
        </h2>

        <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-600">
          Conheça uma forma mais clara de conectar pessoas, produtos e
          processos em uma única jornada.
        </p>

        <Link
          href="/solicitar-acesso"
          className="mt-8 inline-flex rounded-xl bg-[#159b98] px-7 py-4 text-sm font-bold text-white shadow-xl shadow-[#159b98]/20 transition hover:bg-[#0d7774] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#159b98]/30"
        >
          Falar com a Voarix →
        </Link>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-6 py-7 text-sm text-slate-500 sm:flex-row lg:px-8">
          <span>© 2026 Voarix</span>
          <span>Conectando frentes. Simplificando rotas.</span>
        </div>
      </footer>
    </main>
  );
}