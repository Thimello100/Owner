import { NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";

export const runtime = "nodejs";

const segmentosValidos = [
  "agencia",
  "corporativo",
  "lazer",
  "operadora",
  "outro",
] as const;

const colaboradoresValidos = [
  "1-10",
  "11-50",
  "51-200",
  "201-500",
  "501-1000",
  "1000+",
] as const;

const estadosValidos = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO",
  "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI",
  "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
] as const;

function texto(valor: unknown, limite: number) {
  if (typeof valor !== "string") {
    return "";
  }

  return valor.trim().slice(0, limite);
}

function somenteNumeros(valor: string) {
  return valor.replace(/\D/g, "");
}

function validarCnpj(valor: string) {
  const cnpj = somenteNumeros(valor);

  if (cnpj.length !== 14 || /^(\d)\1+$/.test(cnpj)) {
    return false;
  }

  function calcularDigito(base: string, pesos: number[]) {
    const total = base.split("").reduce(
      (soma, digito, indice) =>
        soma + Number(digito) * pesos[indice],
      0,
    );

    const resto = total % 11;
    return resto < 2 ? 0 : 11 - resto;
  }

  const primeiroDigito = calcularDigito(
    cnpj.slice(0, 12),
    [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2],
  );

  const segundoDigito = calcularDigito(
    cnpj.slice(0, 12) + primeiroDigito,
    [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2],
  );

  return cnpj === cnpj.slice(0, 12) + primeiroDigito + segundoDigito;
}

function respostaErro(mensagem: string, status: number) {
  return NextResponse.json({ error: mensagem }, { status });
}

export async function POST(request: Request) {
  try {
    const corpo = await request.json();

    if (!corpo || typeof corpo !== "object" || Array.isArray(corpo)) {
      return respostaErro("Dados inválidos.", 400);
    }

    const dados = corpo as Record<string, unknown>;

    const razaoSocial = texto(dados.razaoSocial, 150);
    const nomeFantasia = texto(dados.nomeFantasia, 150);
    const cnpj = somenteNumeros(texto(dados.cnpj, 18));
    const segmento = texto(dados.segmento, 30);
    const colaboradores = texto(dados.colaboradores, 20);
    const cep = somenteNumeros(texto(dados.cep, 9));
    const logradouro = texto(dados.logradouro, 180);
    const numero = texto(dados.numero, 20);
    const complemento = texto(dados.complemento, 100);
    const bairro = texto(dados.bairro, 100);
    const cidade = texto(dados.cidade, 100);
    const uf = texto(dados.uf, 2).toUpperCase();
    const responsavel = texto(dados.responsavel, 150);
    const email = texto(dados.email, 254).toLowerCase();
    const telefone = texto(dados.telefone, 30);
    const aceitaContato = dados.aceitaContato === true;

    const camposObrigatorios = [
      razaoSocial,
      nomeFantasia,
      cnpj,
      segmento,
      colaboradores,
      cep,
      logradouro,
      numero,
      bairro,
      cidade,
      uf,
      responsavel,
      email,
      telefone,
    ];

    if (camposObrigatorios.some((campo) => !campo)) {
      return respostaErro(
        "Preencha todos os campos obrigatórios.",
        400,
      );
    }

    if (!validarCnpj(cnpj)) {
      return respostaErro("Informe um CNPJ válido.", 400);
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return respostaErro("Informe um e-mail válido.", 400);
    }

    if (cep.length !== 8) {
      return respostaErro("Informe um CEP válido.", 400);
    }

    if (
      !segmentosValidos.includes(
        segmento as (typeof segmentosValidos)[number],
      )
    ) {
      return respostaErro("Segmento inválido.", 400);
    }

    if (
      !colaboradoresValidos.includes(
        colaboradores as (typeof colaboradoresValidos)[number],
      )
    ) {
      return respostaErro(
        "Quantidade de colaboradores inválida.",
        400,
      );
    }

    if (
      !estadosValidos.includes(
        uf as (typeof estadosValidos)[number],
      )
    ) {
      return respostaErro("Estado inválido.", 400);
    }

    if (!aceitaContato) {
      return respostaErro(
        "É necessário aceitar o contato comercial.",
        400,
      );
    }

    const solicitacao = await prisma.registrationRequest.create({
      data: {
        razaoSocial,
        nomeFantasia,
        cnpj,
        segmento,
        responsavel,
        email,
        telefone,
        aceitaContato,
        quantidadeColaboradores: colaboradores,
        cep,
        estado: uf,
        cidade,
        bairro,
        endereco: logradouro,
        numero,
        complemento: complemento || null,
        submittedAt: new Date(),
      },
      select: {
        id: true,
        status: true,
      },
    });

    return NextResponse.json(
      {
        id: solicitacao.id,
        status: solicitacao.status,
      },
      { status: 201 },
    );
  } catch (erro) {
    if (
      erro &&
      typeof erro === "object" &&
      "code" in erro &&
      erro.code === "P2002"
    ) {
      return respostaErro(
        "Já existe uma solicitação para este CNPJ.",
        409,
      );
    }

    console.error("Erro ao criar solicitação:", erro);

    return respostaErro(
      "Não foi possível registrar a solicitação.",
      500,
    );
  }
}
