import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/src/lib/prisma";
import { verificarAcessoAdmin } from "@/src/lib/admin-auth";

export const runtime = "nodejs";

const statusValidos = [
  "RECEBIDA",
  "EM_ANALISE",
  "APROVADA",
  "REJEITADA",
] as const;

export async function GET(request: NextRequest) {
  const erroAutorizacao = verificarAcessoAdmin(request);

  if (erroAutorizacao) {
    return erroAutorizacao;
  }

  const { searchParams } = new URL(request.url);

  const busca = searchParams.get("busca")?.trim() ?? "";
  const status = searchParams.get("status")?.trim() ?? "";
  const paginaInformada = Number(searchParams.get("pagina") ?? "1");
  const limiteInformado = Number(searchParams.get("limite") ?? "20");

  const pagina =
    Number.isInteger(paginaInformada) && paginaInformada > 0
      ? paginaInformada
      : 1;

  const limite =
    Number.isInteger(limiteInformado) &&
    limiteInformado > 0 &&
    limiteInformado <= 100
      ? limiteInformado
      : 20;

  if (
    status &&
    !statusValidos.includes(status as (typeof statusValidos)[number])
  ) {
    return NextResponse.json(
      {
        erro: "Status inválido.",
        statusValidos,
      },
      { status: 400 },
    );
  }

  const where = {
    ...(status ? { status } : {}),
    ...(busca
      ? {
          OR: [
            { cnpj: { contains: busca } },
            { razaoSocial: { contains: busca } },
            { nomeFantasia: { contains: busca } },
            { email: { contains: busca } },
          ],
        }
      : {}),
  };

  const skip = (pagina - 1) * limite;

  const [total, solicitacoes] = await prisma.$transaction([
    prisma.registrationRequest.count({ where }),
    prisma.registrationRequest.findMany({
      where,
      orderBy: {
        submittedAt: "desc",
      },
      skip,
      take: limite,
      select: {
        id: true,
        cnpj: true,
        razaoSocial: true,
        nomeFantasia: true,
        segmento: true,
        responsavel: true,
        email: true,
        telefone: true,
        cidade: true,
        estado: true,
        status: true,
        submittedAt: true,
        reviewedAt: true,
        _count: {
          select: {
            documents: true,
            aiAnalyses: true,
            humanReviews: true,
          },
        },
      },
    }),
  ]);

  return NextResponse.json({
    dados: solicitacoes,
    paginacao: {
      pagina,
      limite,
      total,
      totalPaginas: Math.ceil(total / limite),
    },
  });
}
