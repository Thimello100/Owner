"use client";

import Link from "next/link";
import {
  ChangeEvent,
  FormEvent,
  useState,
} from "react";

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
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO",
  "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI",
  "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
];

const classeInput =
  "mt-2 h-12 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 outline-none transition focus:border-[#14b8a6] focus:ring-4 focus:ring-[#14b8a6]/10";

function somenteNumeros(valor: string) {
  return valor.replace(/\D/g, "");
}

function formatarCep(valor: string) {
  const numeros = somenteNumeros(valor).slice(0, 8);

  return numeros.length > 5
    ? `${numeros.slice(0, 5)}-${numeros.slice(5)}`
    : numeros;
}

function formatarCnpj(valor: string) {
  const numeros = somenteNumeros(valor).slice(0, 14);

  return numeros
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
}

function formatarTelefone(valor: string) {
  const numeros = somenteNumeros(valor).slice(0, 11);

  if (numeros.length <= 10) {
    return numeros
      .replace(/^(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{4})(\d)/, "$1-$2");
  }

  return numeros
    .replace(/^(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2");
}

export default function SolicitarAcessoPage() {
  const [formulario, setFormulario] =
    useState<Formulario>(formularioInicial);
  const [buscandoCep, setBuscandoCep] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [enviado, setEnviado] = useState(false);
  const [erro, setErro] = useState("");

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

  async function buscarEndereco(cep: string) {
    setBuscandoCep(true);
    setErro("");

    try {
      const resposta = await fetch(`/api/cep/${cep}`);
      const dados = await resposta.json();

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
    } catch (erroBusca) {
      setErro(
        erroBusca instanceof Error
          ? erroBusca.message
          : "Não foi possível consultar o CEP.",
      );
    } finally {
      setBuscandoCep(false);
    }
  }

  function atualizarCep(evento: ChangeEvent<HTMLInputElement>) {
    const cep = formatarCep(evento.target.value);

    setFormulario((atual) => ({
      ...atual,
      cep,
    }));

    const cepNumerico = somenteNumeros(cep);

    if (cepNumerico.length === 8) {
      void buscarEndereco(cepNumerico);
    }
  }

  async function enviarSolicitacao(
    evento: FormEvent<HTMLFormElement>,
  ) {
    evento.preventDefault();
    setEnviando(true);
    setErro("");

    try {
      const resposta = await fetch("/api/solicitacoes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formulario),
      });

      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(
          dados.error ?? "Não foi possível enviar a solicitação.",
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

          <h1 className="mt-3 text-3xl font-bold text-[#10233f]">
            Solicitação recebida com sucesso
          </h1>

          <p className="mt-4 leading-7 text-slate-500">
            Recebemos os dados da sua empresa. Nossa equipe fará a análise do
            cadastro e entrará em contato pelo e-mail ou telefone informado.
          </p>

          <Link
            href="/"
            className="mt-8 inline-flex rounded-xl bg-[#14b8a6] px-6 py-3 font-bold text-white"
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

        <section className="mt-10 rounded-[2rem] bg-white p-7 shadow-xl shadow-[#0b1f3a]/10 sm:p-10">
          <h1 className="text-3xl font-bold">
            Cadastre sua empresa na Voarix
          </h1>

          <p className="mt-2 text-slate-500">
            Informe os dados para iniciar o atendimento comercial.
          </p>

          <form
            onSubmit={enviarSolicitacao}
            className="mt-8 space-y-6"
          >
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
                  onChange={(evento) =>
                    setFormulario((atual) => ({
                      ...atual,
                      cnpj: formatarCnpj(evento.target.value),
                    }))
                  }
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
                  <option value="">Selecione</option>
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
                <option value="">Selecione uma faixa</option>
                <option value="1-10">1 a 10 colaboradores</option>
                <option value="11-50">11 a 50 colaboradores</option>
                <option value="51-200">51 a 200 colaboradores</option>
                <option value="201-500">201 a 500 colaboradores</option>
                <option value="501-1000">501 a 1.000 colaboradores</option>
                <option value="1000+">Mais de 1.000 colaboradores</option>
              </select>
            </label>

            <div className="border-t border-slate-200 pt-6">
              <h2 className="text-xl font-bold">Endereço completo</h2>

              <div className="mt-4 grid gap-5 sm:grid-cols-2">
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
                </label>

                <label className="block text-sm font-semibold">
                  Logradouro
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

                <label className="block text-sm font-semibold sm:col-span-2">
                  Estado
                  <select
                    required
                    name="uf"
                    value={formulario.uf}
                    onChange={atualizarCampo}
                    className={classeInput}
                  >
                    <option value="">Selecione o estado</option>
                    {estados.map((estado) => (
                      <option key={estado} value={estado}>
                        {estado}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>

            <div className="border-t border-slate-200 pt-6">
              <h2 className="text-xl font-bold">Dados do responsável</h2>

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
                    type="email"
                    name="email"
                    value={formulario.email}
                    onChange={atualizarCampo}
                    className={classeInput}
                  />
                </label>

                <label className="block text-sm font-semibold">
                  Telefone/WhatsApp
                  <input
                    required
                    type="tel"
                    name="telefone"
                    value={formulario.telefone}
                    onChange={(evento) =>
                      setFormulario((atual) => ({
                        ...atual,
                        telefone: formatarTelefone(evento.target.value),
                      }))
                    }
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

            {erro && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                {erro}
              </p>
            )}

            <button
              type="submit"
              disabled={buscandoCep || enviando}
              className="w-full rounded-2xl bg-[#14b8a6] py-4 font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
            >
              {enviando
                ? "Enviando solicitação..."
                : "Solicitar cadastro da empresa"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
