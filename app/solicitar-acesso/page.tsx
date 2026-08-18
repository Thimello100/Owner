"use client";

import {
  ChangeEvent,
  FormEvent,
  useRef,
  useState,
} from "react";

import {
  cnpjValido,
  formatarCnpj,
  normalizarCnpj,
} from "../../src/lib/cnpj";

type Formulario = {
  razaoSocial: string;
  nomeFantasia: string;
  cnpj: string;
  segmento: string;
  colaboradores: string;
  cep: string;
  logradouro: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  uf: string;
  nomeResponsavel: string;
  email: string;
  telefone: string;
  aceitaContato: boolean;
};

type DadosEmpresa = {
  razaoSocial?: string;
  nomeFantasia?: string;
  cep?: string;
  logradouro?: string;
  numero?: string;
  complemento?: string;
  bairro?: string;
  cidade?: string;
  uf?: string;
};

const formularioInicial: Formulario = {
  razaoSocial: "",
  nomeFantasia: "",
  cnpj: "",
  segmento: "",
  colaboradores: "",
  cep: "",
  logradouro: "",
  numero: "",
  complemento: "",
  bairro: "",
  cidade: "",
  uf: "",
  nomeResponsavel: "",
  email: "",
  telefone: "",
  aceitaContato: false,
};

const classeInput =
  "mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#119b92] focus:ring-2 focus:ring-[#119b92]/20";

function somenteNumeros(valor: string) {
  return valor.replace(/\D/g, "");
}

function formatarCep(valor: string) {
  return somenteNumeros(valor)
    .slice(0, 8)
    .replace(/^(\d{5})(\d)/, "$1-$2");
}

function formatarTelefone(valor: string) {
  const telefone = somenteNumeros(valor).slice(0, 11);

  if (telefone.length <= 10) {
    return telefone
      .replace(/^(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{4})(\d)/, "$1-$2");
  }

  return telefone
    .replace(/^(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2");
}

function obterDadosEmpresa(
  dados: Record<string, unknown>,
): DadosEmpresa {
  const empresa =
    (dados.empresa as Record<string, unknown> | undefined) ??
    (dados.data as Record<string, unknown> | undefined) ??
    dados;

  return {
    razaoSocial: String(
      empresa.razaoSocial ??
        empresa.razao_social ??
        empresa.nome ??
        "",
    ),
    nomeFantasia: String(
      empresa.nomeFantasia ??
        empresa.nome_fantasia ??
        empresa.fantasia ??
        "",
    ),
    cep: String(empresa.cep ?? ""),
    logradouro: String(
      empresa.logradouro ??
        empresa.endereco ??
        empresa.street ??
        "",
    ),
    numero: String(empresa.numero ?? ""),
    complemento: String(empresa.complemento ?? ""),
    bairro: String(empresa.bairro ?? ""),
    cidade: String(
      empresa.cidade ??
        empresa.municipio ??
        empresa.localidade ??
        "",
    ),
    uf: String(
      empresa.uf ??
        empresa.estado ??
        "",
    ),
  };
}

function consultaCancelada(erro: unknown) {
  return (
    erro instanceof Error &&
    erro.name === "AbortError"
  );
}

export default function SolicitarAcessoPage() {
  const [formulario, setFormulario] =
    useState<Formulario>(formularioInicial);

  const [buscandoCep, setBuscandoCep] = useState(false);
  const [buscandoCnpj, setBuscandoCnpj] = useState(false);
  const [mensagemCnpj, setMensagemCnpj] = useState("");
  const [mensagemCep, setMensagemCep] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState("");

  const controladorCnpjRef =
    useRef<AbortController | null>(null);

  const controladorCepRef =
    useRef<AbortController | null>(null);

  const ultimoCnpjConsultadoRef = useRef("");
  const ultimoCepConsultadoRef = useRef("");

  async function buscarEmpresa(valorCnpj: string) {
    const cnpj = normalizarCnpj(valorCnpj);

    if (cnpj.length !== 14) {
      return;
    }

    if (!cnpjValido(cnpj)) {
      setMensagemCnpj(
        "CNPJ inválido. Confira os caracteres e os dígitos verificadores.",
      );
      return;
    }

    if (
      ultimoCnpjConsultadoRef.current === cnpj
    ) {
      return;
    }

    controladorCnpjRef.current?.abort();

    const controlador = new AbortController();

    controladorCnpjRef.current = controlador;
    ultimoCnpjConsultadoRef.current = cnpj;

    setBuscandoCnpj(true);
    setMensagemCnpj("");
    setErro("");

    try {
      const resposta = await fetch(
        `/api/cnpj/${encodeURIComponent(cnpj)}`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
          cache: "no-store",
          signal: controlador.signal,
        },
      );

      const dados = (await resposta.json()) as Record<
        string,
        unknown
      >;

      if (!resposta.ok) {
        throw new Error(
          String(
            dados.error ??
              dados.message ??
              "Não foi possível consultar o CNPJ.",
          ),
        );
      }

      if (dados.empresaEncontrada !== true) {
        setMensagemCnpj(
          String(
            dados.mensagem ??
              "Complete os dados da empresa manualmente.",
          ),
        );
        return;
      }

      const empresa = obterDadosEmpresa(dados);

      setFormulario((atual) => ({
        ...atual,
        razaoSocial:
          empresa.razaoSocial || atual.razaoSocial,
        nomeFantasia:
          empresa.nomeFantasia || atual.nomeFantasia,
        cep: empresa.cep
          ? formatarCep(empresa.cep)
          : atual.cep,
        logradouro:
          empresa.logradouro || atual.logradouro,
        numero: empresa.numero || atual.numero,
        complemento:
          empresa.complemento || atual.complemento,
        bairro: empresa.bairro || atual.bairro,
        cidade: empresa.cidade || atual.cidade,
        uf: empresa.uf || atual.uf,
      }));

      setMensagemCnpj(
        "Dados da empresa encontrados com sucesso.",
      );
    } catch (erroBusca) {
      if (consultaCancelada(erroBusca)) {
        return;
      }

      ultimoCnpjConsultadoRef.current = "";

      setMensagemCnpj(
        erroBusca instanceof Error
          ? erroBusca.message
          : "Não foi possível consultar o CNPJ.",
      );
    } finally {
      if (
        controladorCnpjRef.current === controlador
      ) {
        controladorCnpjRef.current = null;
        setBuscandoCnpj(false);
      }
    }
  }

  function atualizarCnpj(
    evento: ChangeEvent<HTMLInputElement>,
  ) {
    const cnpj = formatarCnpj(evento.target.value);
    const cnpjNormalizado = normalizarCnpj(cnpj);

    setFormulario((atual) => ({
      ...atual,
      cnpj,
    }));

    setMensagemCnpj("");

    if (cnpjNormalizado.length !== 14) {
      controladorCnpjRef.current?.abort();
      controladorCnpjRef.current = null;
      ultimoCnpjConsultadoRef.current = "";
      setBuscandoCnpj(false);
      return;
    }

    void buscarEmpresa(cnpj);
  }

  async function buscarEndereco(cep: string) {
    const cepNormalizado = somenteNumeros(cep);

    if (cepNormalizado.length !== 8) {
      return;
    }

    if (
      ultimoCepConsultadoRef.current === cepNormalizado
    ) {
      return;
    }

    controladorCepRef.current?.abort();

    const controlador = new AbortController();

    controladorCepRef.current = controlador;
    ultimoCepConsultadoRef.current = cepNormalizado;

    setBuscandoCep(true);
    setMensagemCep("");
    setErro("");

    try {
      const resposta = await fetch(
        `/api/cep/${encodeURIComponent(cepNormalizado)}`,
        {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
          cache: "no-store",
          signal: controlador.signal,
        },
      );

      const dados = (await resposta.json()) as Record<
        string,
        unknown
      >;

      if (!resposta.ok) {
        throw new Error(
          String(
            dados.error ??
              "CEP não encontrado.",
          ),
        );
      }

      setFormulario((atual) => ({
        ...atual,
        logradouro: String(
          dados.logradouro ?? atual.logradouro,
        ),
        complemento:
          atual.complemento ||
          String(dados.complemento ?? ""),
        bairro: String(
          dados.bairro ?? atual.bairro,
        ),
        cidade: String(
          dados.cidade ??
            dados.localidade ??
            atual.cidade,
        ),
        uf: String(dados.uf ?? atual.uf),
      }));

      setMensagemCep(
        "Endereço preenchido automaticamente.",
      );
    } catch (erroBusca) {
      if (consultaCancelada(erroBusca)) {
        return;
      }

      ultimoCepConsultadoRef.current = "";

      setMensagemCep(
        erroBusca instanceof Error
          ? erroBusca.message
          : "Não foi possível consultar o CEP.",
      );
    } finally {
      if (
        controladorCepRef.current === controlador
      ) {
        controladorCepRef.current = null;
        setBuscandoCep(false);
      }
    }
  }

  function atualizarCep(
    evento: ChangeEvent<HTMLInputElement>,
  ) {
    const cep = formatarCep(evento.target.value);

    setFormulario((atual) => ({
      ...atual,
      cep,
    }));

    setMensagemCep("");

    const cepNormalizado = somenteNumeros(cep);

    if (cepNormalizado.length !== 8) {
      controladorCepRef.current?.abort();
      controladorCepRef.current = null;
      ultimoCepConsultadoRef.current = "";
      setBuscandoCep(false);
      return;
    }

    void buscarEndereco(cepNormalizado);
  }

  function atualizarCampo(
    evento: ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >,
  ) {
    const nome = evento.target.name as keyof Formulario;
    const valor = evento.target.value;

    setFormulario((atual) => ({
      ...atual,
      [nome]: valor,
    }));
  }

  async function enviarSolicitacao(
    evento: FormEvent<HTMLFormElement>,
  ) {
    evento.preventDefault();
    setEnviando(true);
    setErro("");

    try {
      if (!cnpjValido(formulario.cnpj)) {
        throw new Error(
          "Informe um CNPJ válido antes de enviar.",
        );
      }

      const resposta = await fetch(
        "/api/solicitacoes",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            ...formulario,
            responsavel: formulario.nomeResponsavel,
            aceitaContato: formulario.aceitaContato,
          }),
        },
      );

      const dados = (await resposta.json()) as Record<
        string,
        unknown
      >;

      if (!resposta.ok) {
        throw new Error(
          String(
            dados.error ??
              "Não foi possível enviar a solicitação.",
          ),
        );
      }

      setEnviado(true);
    } catch (erroEnvio) {
      setErro(
        erroEnvio instanceof Error
          ? erroEnvio.message
          : "Não foi possível enviar a solicitação.",
      );
    } finally {
      setEnviando(false);
    }
  }

  if (enviado) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#f5f7fa] px-6 py-10">
        <section className="w-full max-w-xl rounded-[2rem] bg-white p-8 text-center shadow-xl shadow-[#0b1f3a]/10 sm:p-10">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#dff8f5] text-3xl font-bold text-[#119b92]">
            ✓
          </div>

          <p className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-[#119b92]">
            Cadastro corporativo
          </p>

          <h1 className="mt-3 text-3xl font-bold text-[#0b1f3a]">
            Solicitação enviada
          </h1>

          <p className="mt-4 text-slate-600">
            Recebemos os dados da sua empresa. Nossa equipe
            analisará a solicitação e entrará em contato.
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f5f7fa] px-6 py-10">
      <section className="mx-auto max-w-4xl">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#119b92]">
            Cadastro corporativo
          </p>

          <h1 className="mt-3 text-3xl font-bold text-[#0b1f3a] sm:text-4xl">
            Solicite acesso à plataforma
          </h1>

          <p className="mt-3 max-w-2xl text-slate-600">
            Informe os dados da sua empresa. Após a análise,
            nossa equipe entrará em contato.
          </p>
        </div>

        <form
          onSubmit={enviarSolicitacao}
          className="rounded-[2rem] bg-white p-6 shadow-xl shadow-[#0b1f3a]/10 sm:p-10"
        >
          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-bold text-[#0b1f3a]">
                Dados da empresa
              </h2>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  CNPJ
                  <input
                    required
                    name="cnpj"
                    value={formulario.cnpj}
                    onChange={atualizarCnpj}
                    inputMode="text"
                    autoCapitalize="characters"
                    placeholder="AA.AAA.AAA/AAAA-00"
                    className={classeInput}
                  />

                  {buscandoCnpj && (
                    <span
                      role="status"
                      aria-live="polite"
                      className="mt-2 block text-xs font-medium text-slate-500"
                    >
                      Consultando os dados da empresa...
                    </span>
                  )}

                  {!buscandoCnpj && mensagemCnpj && (
                    <span
                      role="status"
                      aria-live="polite"
                      className={`mt-2 block text-xs font-medium ${
                        mensagemCnpj.includes("sucesso")
                          ? "text-[#119b92]"
                          : "text-amber-700"
                      }`}
                    >
                      {mensagemCnpj}
                    </span>
                  )}
                </label>

                <label className="block text-sm font-semibold">
                  Razão social
                  <input
                    required
                    name="razaoSocial"
                    value={formulario.razaoSocial}
                    onChange={atualizarCampo}
                    className={classeInput}
                  />
                </label>

                <label className="block text-sm font-semibold">
                  Nome fantasia
                  <input
                    name="nomeFantasia"
                    value={formulario.nomeFantasia}
                    onChange={atualizarCampo}
                    className={classeInput}
                  />
                </label>

                <label className="block text-sm font-semibold">
                  Segmento
                  <select
                    required
                    name="segmento"
                    value={formulario.segmento}
                    onChange={atualizarCampo}
                    className={classeInput}
                  >
                    <option value="">Selecione</option>
                    <option value="agencia">
                      Agência de viagens
                    </option>
                    <option value="corporativo">
                      Turismo corporativo
                    </option>
                    <option value="lazer">
                      Turismo de lazer
                    </option>
                    <option value="operadora">
                      Operadora
                    </option>
                    <option value="outro">Outro</option>
                  </select>
                </label>

                <label className="block text-sm font-semibold sm:col-span-2">
                  Quantidade de colaboradores
                  <select
                    required
                    name="colaboradores"
                    value={formulario.colaboradores}
                    onChange={atualizarCampo}
                    className={classeInput}
                  >
                    <option value="">
                      Selecione uma faixa
                    </option>
                    <option value="1-10">
                      1 a 10 colaboradores
                    </option>
                    <option value="11-50">
                      11 a 50 colaboradores
                    </option>
                    <option value="51-200">
                      51 a 200 colaboradores
                    </option>
                    <option value="201-500">
                      201 a 500 colaboradores
                    </option>
                    <option value="501-1000">
                      501 a 1.000 colaboradores
                    </option>
                    <option value="1000+">
                      Mais de 1.000 colaboradores
                    </option>
                  </select>
                </label>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#0b1f3a]">
                Endereço da empresa
              </h2>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  CEP
                  <input
                    required
                    name="cep"
                    value={formulario.cep}
                    onChange={atualizarCep}
                    inputMode="numeric"
                    placeholder="00000-000"
                    className={classeInput}
                  />

                  {buscandoCep && (
                    <span
                      role="status"
                      aria-live="polite"
                      className="mt-2 block text-xs font-medium text-slate-500"
                    >
                      Consultando endereço...
                    </span>
                  )}

                  {!buscandoCep && mensagemCep && (
                    <span
                      role="status"
                      aria-live="polite"
                      className={`mt-2 block text-xs font-medium ${
                        mensagemCep.includes("preenchido")
                          ? "text-[#119b92]"
                          : "text-amber-700"
                      }`}
                    >
                      {mensagemCep}
                    </span>
                  )}
                </label>

                <label className="block text-sm font-semibold">
                  Estado
                  <input
                    required
                    name="uf"
                    maxLength={2}
                    value={formulario.uf}
                    onChange={(evento) =>
                      setFormulario((atual) => ({
                        ...atual,
                        uf: evento.target.value
                          .toUpperCase()
                          .slice(0, 2),
                      }))
                    }
                    className={classeInput}
                  />
                </label>

                <label className="block text-sm font-semibold">
                  Cidade
                  <input
                    required
                    name="cidade"
                    value={formulario.cidade}
                    onChange={atualizarCampo}
                    className={classeInput}
                  />
                </label>

                <label className="block text-sm font-semibold">
                  Bairro
                  <input
                    required
                    name="bairro"
                    value={formulario.bairro}
                    onChange={atualizarCampo}
                    className={classeInput}
                  />
                </label>

                <label className="block text-sm font-semibold sm:col-span-2">
                  Endereço
                  <input
                    required
                    name="logradouro"
                    value={formulario.logradouro}
                    onChange={atualizarCampo}
                    className={classeInput}
                  />
                </label>

                <label className="block text-sm font-semibold">
                  Número
                  <input
                    required
                    name="numero"
                    value={formulario.numero}
                    onChange={atualizarCampo}
                    className={classeInput}
                  />
                </label>

                <label className="block text-sm font-semibold">
                  Complemento
                  <input
                    name="complemento"
                    value={formulario.complemento}
                    onChange={atualizarCampo}
                    className={classeInput}
                  />
                </label>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-bold text-[#0b1f3a]">
                Dados do responsável
              </h2>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold sm:col-span-2">
                  Nome do responsável
                  <input
                    required
                    name="nomeResponsavel"
                    value={formulario.nomeResponsavel}
                    onChange={atualizarCampo}
                    className={classeInput}
                  />
                </label>

                <label className="block text-sm font-semibold">
                  E-mail
                  <input
                    required
                    type="email"
                    name="email"
                    value={formulario.email}
                    onChange={atualizarCampo}
                    className={classeInput}
                  />
                </label>

                <label className="block text-sm font-semibold">
                  Telefone
                  <input
                    name="telefone"
                    value={formulario.telefone}
                    onChange={(evento) =>
                      setFormulario((atual) => ({
                        ...atual,
                        telefone: formatarTelefone(
                          evento.target.value,
                        ),
                      }))
                    }
                    inputMode="tel"
                    placeholder="(00) 00000-0000"
                    className={classeInput}
                  />
                </label>
              </div>
            </section>

            <label className="flex items-start gap-3 text-sm text-slate-600">
              <input
                required
                type="checkbox"
                checked={formulario.aceitaContato}
                onChange={(evento) =>
                  setFormulario((atual) => ({
                    ...atual,
                    aceitaContato: evento.target.checked,
                  }))
                }
                className="mt-1 h-4 w-4"
              />
              <span>
                Aceito receber contato comercial sobre a plataforma.
              </span>
            </label>

            {erro && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {erro}
              </div>
            )}

            <button
              type="submit"
              disabled={
                enviando ||
                buscandoCnpj ||
                buscandoCep
              }
              className="w-full rounded-xl bg-[#119b92] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#0d827b] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {enviando
                ? "Enviando solicitação..."
                : "Solicitar acesso"}
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
