"use client";

import { FormEvent, useState } from "react";

type StatusSolicitacao =
  | "RECEBIDA"
  | "EM_ANALISE"
  | "APROVADA"
  | "REJEITADA";

type Solicitacao = {
  id: string;
  cnpj: string;
  razaoSocial: string;
  nomeFantasia: string | null;
  segmento: string | null;
  responsavel: string;
  email: string;
  telefone: string | null;
  cidade: string | null;
  estado: string | null;
  status: StatusSolicitacao;
  submittedAt: string;
  reviewedAt: string | null;
  _count: {
    documents: number;
    aiAnalyses: number;
    humanReviews: number;
  };
};

type RespostaLista = {
  dados: Solicitacao[];
  paginacao: {
    pagina: number;
    limite: number;
    total: number;
    totalPaginas: number;
  };
};

type RespostaErro = {
  erro?: string;
  error?: string;
};

const statusOpcoes: Array<{
  valor: "" | StatusSolicitacao;
  nome: string;
}> = [
  { valor: "", nome: "Todos os status" },
  { valor: "RECEBIDA", nome: "Recebida" },
  { valor: "EM_ANALISE", nome: "Em análise" },
  { valor: "APROVADA", nome: "Aprovada" },
  { valor: "REJEITADA", nome: "Rejeitada" },
];

function nomeStatus(status: StatusSolicitacao) {
  const nomes: Record<StatusSolicitacao, string> = {
    RECEBIDA: "Recebida",
    EM_ANALISE: "Em análise",
    APROVADA: "Aprovada",
    REJEITADA: "Rejeitada",
  };

  return nomes[status];
}

function classeStatus(status: StatusSolicitacao) {
  const classes: Record<StatusSolicitacao, string> = {
    RECEBIDA: "bg-blue-50 text-blue-700",
    EM_ANALISE: "bg-amber-50 text-amber-700",
    APROVADA: "bg-emerald-50 text-emerald-700",
    REJEITADA: "bg-red-50 text-red-700",
  };

  return classes[status];
}

function formatarData(data: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(data));
}

export default function SolicitacoesPage() {
  const [chaveAdmin, setChaveAdmin] = useState("");
  const [busca, setBusca] = useState("");
  const [status, setStatus] = useState<"" | StatusSolicitacao>("");
  const [solicitacoes, setSolicitacoes] = useState<Solicitacao[]>([]);
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(1);
  const [total, setTotal] = useState(0);
  const [carregando, setCarregando] = useState(false);
  const [erro, setErro] = useState("");
  const [selecionada, setSelecionada] = useState<Solicitacao | null>(null);
  const [novoStatus, setNovoStatus] =
    useState<StatusSolicitacao>("EM_ANALISE");
  const [justificativa, setJustificativa] = useState("");
  const [salvando, setSalvando] = useState(false);

  async function carregarSolicitacoes(paginaAtual: number) {
    const chave = chaveAdmin.trim();

    if (!chave) {
      setErro("Informe a chave administrativa.");
      return;
    }

    setCarregando(true);
    setErro("");

    try {
      const parametros = new URLSearchParams({
        pagina: String(paginaAtual),
        limite: "20",
      });

      if (busca.trim()) {
        parametros.set("busca", busca.trim());
      }

      if (status) {
        parametros.set("status", status);
      }

      const resposta = await fetch(
        "/api/admin/solicitacoes?" + parametros.toString(),
        {
          method: "GET",
          headers: {
            Accept: "application/json",
            "x-admin-api-key": chave,
            Authorization: "Bearer " + chave,
          },
          cache: "no-store",
        },
      );

      const dados: unknown = await resposta.json();

      if (!resposta.ok) {
        let mensagemErro =
          "Não foi possível carregar as solicitações.";

        if (typeof dados === "object" && dados !== null) {
          const respostaErro = dados as RespostaErro;

          if (typeof respostaErro.erro === "string") {
            mensagemErro = respostaErro.erro;
          } else if (typeof respostaErro.error === "string") {
            mensagemErro = respostaErro.error;
          }
        }

        throw new Error(mensagemErro);
      }

      const lista = dados as RespostaLista;

      setSolicitacoes(lista.dados);
      setPagina(lista.paginacao.pagina);
      setTotalPaginas(lista.paginacao.totalPaginas);
      setTotal(lista.paginacao.total);
    } catch (erroBusca) {
      setSolicitacoes([]);
      setErro(
        erroBusca instanceof Error
          ? erroBusca.message
          : "Não foi possível carregar as solicitações.",
      );
    } finally {
      setCarregando(false);
    }
  }

  function pesquisar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    void carregarSolicitacoes(1);
  }

  function abrirAnalise(solicitacao: Solicitacao) {
    setSelecionada(solicitacao);
    setNovoStatus(
      solicitacao.status === "RECEBIDA"
        ? "EM_ANALISE"
        : solicitacao.status,
    );
    setJustificativa("");
    setErro("");
  }

  async function salvarAnalise(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    if (!selecionada) {
      return;
    }

    if (!justificativa.trim()) {
      setErro("A justificativa da análise é obrigatória.");
      return;
    }

    setSalvando(true);
    setErro("");

    try {
      const chave = chaveAdmin.trim();

      const resposta = await fetch(
        "/api/admin/solicitacoes/" + selecionada.id,
        {
          method: "PATCH",
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            "x-admin-api-key": chave,
            Authorization: "Bearer " + chave,
          },
          body: JSON.stringify({
            status: novoStatus,
            justificativa: justificativa.trim(),
          }),
        },
      );

      const dados: unknown = await resposta.json();

      if (!resposta.ok) {
        let mensagemErro =
          "Não foi possível atualizar a solicitação.";

        if (typeof dados === "object" && dados !== null) {
          const respostaErro = dados as RespostaErro;

          if (typeof respostaErro.erro === "string") {
            mensagemErro = respostaErro.erro;
          } else if (typeof respostaErro.error === "string") {
            mensagemErro = respostaErro.error;
          }
        }

        throw new Error(mensagemErro);
      }

      setSelecionada(null);
      setJustificativa("");
      await carregarSolicitacoes(pagina);
    } catch (erroAtualizacao) {
      setErro(
        erroAtualizacao instanceof Error
          ? erroAtualizacao.message
          : "Não foi possível atualizar a solicitação.",
      );
    } finally {
      setSalvando(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f5f7fa] px-6 py-10 text-[#0b1f3a]">
      <section className="mx-auto max-w-7xl">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#119b92]">
          Voarix
        </p>

        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
          Solicitações de acesso
        </h1>

        <p className="mt-3 text-slate-600">
          Analise e acompanhe as empresas que solicitaram acesso.
        </p>

        <form
          onSubmit={pesquisar}
          className="mt-8 rounded-2xl bg-white p-5 shadow-lg"
        >
          <div className="grid gap-4 lg:grid-cols-[1fr_1fr_auto]">
            <label className="text-sm font-semibold">
              Chave administrativa
              <input
                type="password"
                value={chaveAdmin}
                onChange={(evento) => setChaveAdmin(evento.target.value)}
                placeholder="Digite a ADMIN_API_KEY"
                className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#119b92]"
              />
            </label>

            <label className="text-sm font-semibold">
              Buscar empresa
              <input
                value={busca}
                onChange={(evento) => setBusca(evento.target.value)}
                placeholder="CNPJ, razão social ou e-mail"
                className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#119b92]"
              />
            </label>

            <button
              type="submit"
              className="self-end rounded-xl bg-[#119b92] px-6 py-3 font-bold text-white hover:bg-[#0d827b]"
            >
              Buscar
            </button>
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
            <label className="text-sm font-semibold">
              Status
              <select
                value={status}
                onChange={(evento) =>
                  setStatus(
                    evento.target.value as "" | StatusSolicitacao,
                  )
                }
                className="mt-2 rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-[#119b92]"
              >
                {statusOpcoes.map((opcao) => (
                  <option key={opcao.valor} value={opcao.valor}>
                    {opcao.nome}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </form>

        {erro && (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {erro}
          </div>
        )}

        <div className="mt-6 flex items-center justify-between">
          <p className="text-sm text-slate-600">
            {total} solicitação(ões) encontrada(s)
          </p>

          <button
            type="button"
            onClick={() => void carregarSolicitacoes(pagina)}
            className="text-sm font-bold text-[#119b92] hover:underline"
          >
            Atualizar
          </button>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl bg-white shadow-lg">
          {carregando ? (
            <p className="p-10 text-center text-slate-500">
              Carregando solicitações...
            </p>
          ) : solicitacoes.length === 0 ? (
            <p className="p-10 text-center text-slate-500">
              Nenhuma solicitação encontrada.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-left text-sm">
                <thead className="bg-[#0b1f3a] text-white">
                  <tr>
                    <th className="px-5 py-4">Empresa</th>
                    <th className="px-5 py-4">CNPJ</th>
                    <th className="px-5 py-4">Responsável</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Data</th>
                    <th className="px-5 py-4">Ação</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {solicitacoes.map((solicitacao) => (
                    <tr key={solicitacao.id}>
                      <td className="px-5 py-4 font-bold">
                        {solicitacao.razaoSocial}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {solicitacao.cnpj}
                      </td>

                      <td className="px-5 py-4">
                        <p>{solicitacao.responsavel}</p>
                        <p className="text-xs text-slate-500">
                          {solicitacao.email}
                        </p>
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={
                            "rounded-full px-3 py-1 text-xs font-bold " +
                            classeStatus(solicitacao.status)
                          }
                        >
                          {nomeStatus(solicitacao.status)}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-xs text-slate-500">
                        {formatarData(solicitacao.submittedAt)}
                      </td>

                      <td className="px-5 py-4">
                        <button
                          type="button"
                          onClick={() => abrirAnalise(solicitacao)}
                          className="rounded-lg bg-[#119b92] px-3 py-2 text-xs font-bold text-white"
                        >
                          Analisar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between">
          <button
            type="button"
            disabled={pagina <= 1 || carregando}
            onClick={() => {
              const anterior = pagina - 1;
              setPagina(anterior);
              void carregarSolicitacoes(anterior);
            }}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold disabled:opacity-40"
          >
            Anterior
          </button>

          <span className="text-sm text-slate-600">
            Página {pagina} de {totalPaginas}
          </span>

          <button
            type="button"
            disabled={pagina >= totalPaginas || carregando}
            onClick={() => {
              const proxima = pagina + 1;
              setPagina(proxima);
              void carregarSolicitacoes(proxima);
            }}
            className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-bold disabled:opacity-40"
          >
            Próxima
          </button>
        </div>
      </section>

      {selecionada && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0b1f3a]/60 p-5">
          <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                Analisar solicitação
              </h2>

              <button
                type="button"
                onClick={() => setSelecionada(null)}
                className="text-2xl text-slate-400"
              >
                ×
              </button>
            </div>

            <p className="mt-3 font-bold">
              {selecionada.razaoSocial}
            </p>

            <form
              onSubmit={salvarAnalise}
              className="mt-6 space-y-5"
            >
              <label className="block text-sm font-bold">
                Novo status
                <select
                  value={novoStatus}
                  onChange={(evento) =>
                    setNovoStatus(
                      evento.target.value as StatusSolicitacao,
                    )
                  }
                  className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3"
                >
                  {statusOpcoes
                    .filter((opcao) => opcao.valor)
                    .map((opcao) => (
                      <option key={opcao.valor} value={opcao.valor}>
                        {opcao.nome}
                      </option>
                    ))}
                </select>
              </label>

              <label className="block text-sm font-bold">
                Justificativa
                <textarea
                  required
                  maxLength={2000}
                  rows={5}
                  value={justificativa}
                  onChange={(evento) =>
                    setJustificativa(evento.target.value)
                  }
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3"
                />
              </label>

              <div className="flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelecionada(null)}
                  className="rounded-xl border border-slate-300 px-5 py-3 font-bold"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  disabled={salvando}
                  className="rounded-xl bg-[#119b92] px-5 py-3 font-bold text-white disabled:opacity-50"
                >
                  {salvando ? "Salvando..." : "Salvar análise"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}