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

type StatusValido = (typeof statusValidos)[number];

function statusValido(status: string): status is StatusValido {
  switch (status) {
    case "RECEBIDA":
    case "EM_ANALISE":
    case "APROVADA":
    case "REJEITADA":
      return true;
    default:
      return false;
  }
}

export async function PATCH(
  request: NextRequest,
  contexto: {
    params: Promise<{
      id: string;
    }>;
  },
) {
  const erroAutorizacao = verificarAcessoAdmin(request);

  if (erroAutorizacao) {
    return erroAutorizacao;
  }

  const parametros = await contexto.params;
  const id = parametros.id.trim();

  if (!id) {
    return NextResponse.json(
      {
        erro: "Identificador da solicitacao nao informado.",
      },
      {
        status: 400,
      },
    );
  }

  let corpo: unknown;

  try {
    corpo = await request.json();
  } catch {
    return NextResponse.json(
      {
        erro: "O corpo da requisicao precisa ser um JSON valido.",
      },
      {
        status: 400,
      },
    );
  }

  if (
    !corpo ||
    typeof corpo !== "object" ||
    Array.isArray(corpo)
  ) {
    return NextResponse.json(
      {
        erro: "O corpo da requisicao e invalido.",
      },
      {
        status: 400,
      },
    );
  }

  const dados = corpo as {
    status?: unknown;
    justificativa?: unknown;
  };

  const status =
    typeof dados.status === "string"
      ? dados.status.trim().toUpperCase()
      : "";

  const justificativa =
    typeof dados.justificativa === "string"
      ? dados.justificativa.trim()
      : "";

  if (!statusValido(status)) {
    return NextResponse.json(
      {
        erro: "Status invalido.",
        statusValidos,
      },
      {
        status: 400,
      },
    );
  }

  if (!justificativa) {
    return NextResponse.json(
      {
        erro: "A justificativa da analise e obrigatoria.",
      },
      {
        status: 400,
      },
    );
  }

  if (justificativa.substring(0, 2001) !== justificativa) {
    return NextResponse.json(
      {
        erro: "A justificativa deve ter no maximo 2000 caracteres.",
      },
      {
        status: 400,
      },
    );
  }

  const statusFinal =
    status === "APROVADA" || status === "REJEITADA";

  try {
    const solicitacao = await prisma.$transaction(async (tx) => {
      const existente =
        await tx.registrationRequest.findUnique({
          where: {
            id,
          },
          select: {
            id: true,
          },
        });

      if (!existente) {
        return null;
      }

      return tx.registrationRequest.update({
        where: {
          id,
        },
        data: {
          status,
          reviewedAt: statusFinal ? new Date() : null,
          humanReviews: {
            create: {
              decision: status,
              justification: justificativa,
            },
          },
        },
        select: {
          id: true,
          cnpj: true,
          razaoSocial: true,
          nomeFantasia: true,
          status: true,
          submittedAt: true,
          reviewedAt: true,
          updatedAt: true,
          humanReviews: {
            orderBy: {
              createdAt: "desc",
            },
            take: 1,
            select: {
              id: true,
              reviewerId: true,
              decision: true,
              justification: true,
              createdAt: true,
            },
          },
        },
      });
    });

    if (!solicitacao) {
      return NextResponse.json(
        {
          erro: "Solicitacao nao encontrada.",
        },
        {
          status: 404,
        },
      );
    }

    return NextResponse.json(
      {
        mensagem: "Solicitacao atualizada com sucesso.",
        dados: solicitacao,
      },
      {
        status: 200,
      },
    );
  } catch (erro) {
    console.error(
      "Erro ao atualizar solicitacao administrativa:",
      erro,
    );

    return NextResponse.json(
      {
        erro: "Nao foi possivel atualizar a solicitacao.",
      },
      {
        status: 500,
      },
    );
  }
}