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

type ContextoRota = {
  params: Promise<{
    id: string;
  }>;
};

function statusValido(status: string): status is StatusValido {
  return statusValidos.includes(status as StatusValido);
}

export async function PATCH(
  request: NextRequest,
  contexto: ContextoRota,
) {
  const erroAutorizacao = verificarAcessoAdmin(request);

  if (erroAutorizacao) {
    return erroAutorizacao;
  }

  const { id } = await contexto.params;

  if (!id.trim()) {
    return NextResponse.json(
      {
        erro: "Identificador da solicitação não informado.",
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
        erro: "O corpo da requisição precisa ser um JSON válido.",
      },
      {
        status: 400,
      },
    );
  }

  if (!corpo || typeof corpo !== "object") {
    return NextResponse.json(
      {
        erro: "O corpo da requisição é inválido.",
      },
      {
        status: 400,
      },
    );
  }

  const dados = corpo as Record<string, unknown>;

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
        erro: "Status inválido.",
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
        erro: "A justificativa da análise é obrigatória.",
      },
      {
        status: 400,
      },
    );
  }

  if (justificativa.length > 2000) {
    return NextResponse.json(
      {
        erro: "A justificativa deve ter no máximo 2000 caracteres.",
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
      const solicitacaoExistente =
        await tx.registrationRequest.findUnique({
          where: {
            id,
          },
          select: {
            id: true,
          },
        });

      if (!solicitacaoExistente) {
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
          erro: "Solicitação não encontrada.",
        },
        {
          status: 404,
        },
      );
    }

    return NextResponse.json(
      {
        mensagem: "Solicitação atualizada com sucesso.",
        dados: solicitacao,
      },
      {
        status: 200,
      },
    );
  } catch (erro) {
    console.error(
      "Erro ao atualizar solicitação administrativa:",
      erro,
    );

    return NextResponse.json(
      {
        erro: "Não foi possível atualizar a solicitação.",
      },
      {
        status: 500,
      },
    );
  }
}+