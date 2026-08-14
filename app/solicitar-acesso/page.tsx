"use client";

import Link from "next/link";
import { ChangeEvent, FormEvent, useState } from "react";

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
  responsavel: string;
  email: string;
  telefone: string;
  aceitaContato: boolean;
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
  responsavel: "",
  email: "",
  telefone: "",
  aceitaContato: false,
};

const estados = [
  "AC",
  "AL",
  "AP",
  "AM",
  "BA",
  "CE",
  "DF",
  "ES",
  "GO",
  "MA",
  "MT",
  "MS",
  "MG",
  "PA",
  "PB",
  "PR",
  "PE",
  "PI",
  "RJ",
  "RN",
  "RS",
  "RO",
  "RR",
  "SC",
  "SP",
  "SE",
  "TO",
];

function apenasNumeros(valor: string) {
  return valor.replace(/\D/g, "");
}

function formatarCep(valor: string) {
  const numeros = apenasNumeros(valor).slice(0, 8);

  if (numeros.length > 5) {
    return `${numeros.slice(0, 5)}-${numeros.slice(5)}`;
  }

  return numeros;
}

function formatarCnpj(valor: string) {
  const numeros = apenasNumeros(valor).slice(0, 14);

  return numeros
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
}

function formatarTelefone(valor: string) {
  const numeros = apenasNumeros(valor).slice(0, 11);

  if (numeros.length <= 10) {
    return numeros
      .replace(/^(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{4})(\d)/, "$1-$2");
  }

  return numeros
    .replace(/^(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2");
}

const classeInput =
  "mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-[#14b8a6] focus:ring-4 focus:ring-[#14b8a6]/10";

export default function SolicitarAcessoPage() {
  const [formulario, setFormulario] =
    useState<Formulario>(formularioInicial);

  const [buscandoCep, setBuscandoCep] = useState(false);
  const [erroCep, setErroCep] = useState("");
  const [enviado, setEnviado] = useState(false);

  function atualizarCampo(
    evento: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) {
    const nome = evento.target.name as keyof Formulario;
    const valor = evento.target.value;

    setFormulario((atual) => ({
      ...atual,
      [nome]: valor,
    }));
  }

  function atualizarCep(evento: ChangeEvent<HTMLInputElement>) {
    const cepFormatado = formatarCep(evento.target.value);

    setFormulario((atual) => ({
      ...atual,
      cep: cepFormatado,
    }));

    setErroCep("");

    const cepNumerico = apenasNumeros(cepFormatado);

    if (cepNumerico.length === 8) {
      void buscarEndereco(cepNumerico);
    }
  }

  async function buscarEndereco(cep: string) {
    setBuscandoCep(true);
    setErroCep("");

    try {
      const resposta = await fetch(`/api/cep/${cep}`);
      const dados = (await resposta.json()) as {
        logradouro?: string;
        complemento?: string;
        bairro?: string;
        cidade?: string;
        uf?: string;
        error?: string;
      };

      if (!resposta.ok) {
        throw new Error(dados.error ?? "CEP não encontrado.");
      }

      setFormulario((atual) => ({
        ...atual,
        logradouro: dados.logradouro ?? "",
        complemento: atual.complemento || dados.complemento || "",
        bairro: dados.bairro ?? "",
        cidade: dados.cidade ?? "",
        uf: dados.uf ?? "",
      }));
    } catch (erro) {
      setErroCep(
        erro instanceof Error
          ? erro.message
          : "Não foi possível consultar o CEP.",
      );
    } finally {
      setBuscandoCep(false);
    }
  }

  function atualizarCnpj(evento: ChangeEvent<HTMLInputElement>) {
    setFormulario((atual) => ({
      ...atual,
      cnpj: formatarCnpj(evento.target.value),
    }));
  }

  function atualizarTelefone(evento: ChangeEvent<HTMLInputElement>) {
    setFormulario((atual) => ({
      ...atual,
      telefone: formatarTelefone(evento.target.value),
    }));
  }

  function enviarSolicitacao(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setEnviado(true);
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

          <h1 className="mt-3 text-3xl font-bold text-[#10233f]">
            Solicitação recebida com sucesso
          </h1>

          <p className="mt-4 leading-7 text-slate-500">
            Recebemos os dados da sua empresa. Nossa equipe fará a análise do
            cadastro e entrará em contato pelo e-mail ou telefone informado.
          </p>

          <div className="mt-6 rounded-2xl bg-[#effcfb] p-5 text-left text-sm leading-6 text-[#176c67]">
            <strong>Próximo passo:</strong> após a aprovação e formalização do
            contrato, você receberá um convite com as instruções para ativar o
            primeiro acesso à plataforma.
          </div>

          <Link
            href="/"
            className="mt-8 inline-flex items-center justify-center rounded-xl bg-[#14b8a6] px-6 py-3 font-bold text-white shadow-lg shadow-[#14b8a6]/20 transition hover:bg-[#0d958d] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-[#14b8a6]/30"
          >
            Voltar para a página inicial
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f5f7fa] px-6 py-10 text-[#10233f]">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-2xl font-black tracking-tight">
          Voa<span className="text-[#14b8a6]">rix</span>
        </Link>

        <div className="mt-10 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <section className="rounded-[2rem] bg-[#0b1f3a] p-8 text-white lg:sticky lg:top-8 lg:self-start">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#78e5dc]">
              Cadastro corporativo
            </p>

            <h1 className="mt-5 text-4xl font-bold leading-tight">
              Cadastre sua empresa na Voarix.
            </h1>

            <p className="mt-5 leading-7 text-slate-300">
              Preencha os dados iniciais para começar o atendimento comercial
              da sua empresa.
            </p>

            <div className="mt-8 space-y-3 text-sm text-slate-200">
              <p>✓ Análise do perfil da empresa</p>
              <p>✓ Endereço preenchido automaticamente pelo CEP</p>
              <p>✓ Proposta comercial transparente</p>
              <p>✓ Contrato de prestação de serviços</p>
              <p>✓ Liberação de usuários após aprovação</p>
            </div>
          </section>

          <section className="rounded-[2rem] bg-white p-7 shadow-xl shadow-[#0b1f3a]/10 sm:p-10">
            <h2 className="text-2xl font-bold">Dados da empresa</h2>

            <p className="mt-2 text-sm text-slate-500">
              Informe os dados para iniciar o atendimento comercial.
            </p>

            <form onSubmit={enviarSolicitacao} className="mt-8 space-y-6">
              <div className="grid gap-5 sm:grid-cols-2">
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
                    required
                    name="nomeFantasia"
                    value={formulario.nomeFantasia}
                    onChange={atualizarCampo}
                    className={classeInput}
                  />
                </label>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block text-sm font-semibold">
                  CNPJ
                  <input
                    required
                    name="cnpj"
                    value={formulario.cnpj}
                    onChange={atualizarCnpj}
                    inputMode="numeric"
                    placeholder="00.000.000/0000-00"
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
                    <option value="" disabled>
                      Selecione
                    </option>
                    <option value="agencia">Agência de viagens</option>
                    <option value="corporativo">Turismo corporativo</option>
                    <option value="lazer">Turismo de lazer</option>
                    <option value="operadora">Operadora</option>
                    <option value="outro">Outro</option>
                  </select>
                </label>
              </div>

              <label className="block text-sm font-semibold">
                Quantidade de colaboradores
                <select
                  required
                  name="colaboradores"
                  value={formulario.colaboradores}
                  onChange={atualizarCampo}
                  className={classeInput}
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
              </label>

              <div className="border-t border-slate-200 pt-6">
                <h3 className="text-lg font-bold">Endereço completo</h3>

                <div className="mt-4 grid gap-5 sm:grid-cols-[0.7fr_1.3fr]">
                  <label className="block text-sm font-semibold">
                    CEP
                    <input
                      required
                      name="cep"
                      value={formulario.cep}
                      onChange={atualizarCep}
                      inputMode="numeric"
                      maxLength={9}
                      placeholder="00000-000"
                      className={classeInput}
                    />

                    {buscandoCep && (
                      <span className="mt-2 block text-xs text-[#119b92]">
                        Buscando endereço...
                      </span>
                    )}

                    {erroCep && (
                      <span className="mt-2 block text-xs text-red-600">
                        {erroCep} Preencha o endereço manualmente.
                      </span>
                    )}
                  </label>

                  <label className="block text-sm font-semibold">
                    Logradouro
                    <input
                      required
                      name="logradouro"
                      value={formulario.logradouro}
                      onChange={atualizarCampo}
                      placeholder="Rua, avenida ou praça"
                      className={classeInput}
                    />
                  </label>
                </div>

                <div className="mt-5 grid gap-5 sm:grid-cols-[0.7fr_1.3fr]">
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
                      placeholder="Sala, conjunto, bloco..."
                      className={classeInput}
                    />
                  </label>
                </div>

                <div className="mt-5 grid gap-5 sm:grid-cols-2">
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
                </div>

                <label className="mt-5 block text-sm font-semibold">
                  Estado
                  <select
                    required
                    name="uf"
                    value={formulario.uf}
                    onChange={atualizarCampo}
                    className={classeInput}
                  >
                    <option value="" disabled>
                      Selecione o estado
                    </option>
                    {estados.map((estado) => (
                      <option key={estado} value={estado}>
                        {estado}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="border-t border-slate-200 pt-6">
                <h3 className="text-lg font-bold">Dados do responsável</h3>

                <label className="mt-4 block text-sm font-semibold">
                  Nome completo
                  <input
                    required
                    name="responsavel"
                    value={formulario.responsavel}
                    onChange={atualizarCampo}
                    className={classeInput}
                  />
                </label>

                <div className="mt-5 grid gap-5 sm:grid-cols-2">
                  <label className="block text-sm font-semibold">
                    E-mail corporativo
                    <input
                      required
                      name="email"
                      value={formulario.email}
                      onChange={atualizarCampo}
                      type="email"
                      placeholder="responsavel@empresa.com.br"
                      className={classeInput}
                    />
                  </label>

                  <label className="block text-sm font-semibold">
                    Telefone/WhatsApp
                    <input
                      required
                      name="telefone"
                      value={formulario.telefone}
                      onChange={atualizarTelefone}
                      type="tel"
                      inputMode="tel"
                      placeholder="(00) 00000-0000"
                      className={classeInput}
                    />
                  </label>
                </div>
              </div>

              <label className="flex items-start gap-3 text-sm leading-6 text-slate-600">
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
                  className="mt-1"
                />

                <span>
                  Aceito receber contato para avaliação, proposta e contrato de
                  prestação de serviços.
                </span>
              </label>

              <button
                type="submit"
                disabled={buscandoCep}
                className="w-full rounded-2xl bg-[#14b8a6] py-4 font-bold text-white shadow-lg shadow-[#14b8a6]/20 transition hover:bg-[#0d958d] hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-[#14b8a6]/30 disabled:cursor-not-allowed disabled:opacity-60"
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