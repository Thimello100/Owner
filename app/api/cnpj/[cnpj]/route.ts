import { NextResponse } from "next/server";

import {
  cnpjValido,
  normalizarCnpj,
} from "../../../../src/lib/cnpj";

type DadosBrasilApi = {
  razao_social?: string;
  nome_fantasia?: string;
  cep?: string;
  logradouro?: string;
  numero?: string;
  complemento?: string;
  bairro?: string;
  municipio?: string;
  uf?: string;
};

type ParametrosRota = {
  params: Promise<{
    cnpj: string;
  }>;
};

function somenteNumeros(valor: string) {
  return valor.replace(/\D/g, "");
}

function obterMensagemErro(status: number) {
  if (status === 403) {
    return "A base de consulta recusou temporariamente esta requisição.";
  }

  if (status === 404) {
    return "Empresa não encontrada para este CNPJ.";
  }

  if (status === 429) {
    return "O serviço de consulta atingiu o limite temporário. Tente novamente em alguns instantes.";
  }

  if (status >= 500) {
    return "O serviço de consulta está temporariamente indisponível.";
  }

  return "Não foi possível consultar a empresa neste momento.";
}

async function consultarBrasilApi(
  cnpj: string,
  tentativa: number,
) {
  const controlador = new AbortController();

  const tempoLimite = setTimeout(() => {
    controlador.abort();
  }, 10000);

  try {
    return await fetch(
      `https://brasilapi.com.br/api/cnpj/v1/${encodeURIComponent(cnpj)}`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
          "Accept-Language": "pt-BR,pt;q=0.9",
          "User-Agent":
            tentativa === 1
              ? "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36"
              : "Voarix-CNPJ-Consulta/1.0",
          Referer: "https://brasilapi.com.br/",
        },
        cache: "no-store",
        signal: controlador.signal,
      },
    );
  } finally {
    clearTimeout(tempoLimite);
  }
}

export async function GET(
  _request: Request,
  context: ParametrosRota,
) {
  const { cnpj: valorRecebido } = await context.params;
  const cnpj = normalizarCnpj(valorRecebido);

  if (cnpj.length !== 14) {
    return NextResponse.json(
      {
        error:
          "CNPJ inválido. Informe 12 caracteres alfanuméricos e 2 dígitos verificadores.",
      },
      { status: 400 },
    );
  }

  if (!cnpjValido(cnpj)) {
    return NextResponse.json(
      {
        error:
          "CNPJ inválido. Confira os caracteres e os dígitos verificadores.",
      },
      { status: 400 },
    );
  }

  /*
   * A BrasilAPI trabalha com o formato numérico tradicional.
   * O formato alfanumérico é aceito e validado pela aplicação,
   * mas a consulta automática fica indisponível até existir
   * um provedor compatível.
   */
  if (!/^\d{14}$/.test(cnpj)) {
    return NextResponse.json({
      empresaEncontrada: false,
      consultaDisponivel: false,
      cnpj,
      mensagem:
        "CNPJ alfanumérico aceito. Complete os dados da empresa manualmente.",
    });
  }

  try {
    let resposta = await consultarBrasilApi(cnpj, 1);

    /*
     * Alguns ambientes recusam a primeira assinatura de requisição.
     * Fazemos uma segunda tentativa com outro User-Agent.
     */
    if (resposta.status === 403) {
      resposta = await consultarBrasilApi(cnpj, 2);
    }

    if (resposta.status === 404) {
      return NextResponse.json({
        empresaEncontrada: false,
        consultaDisponivel: true,
        cnpj,
        mensagem: "Empresa não encontrada para este CNPJ.",
      });
    }

    if (!resposta.ok) {
      return NextResponse.json(
        {
          error: obterMensagemErro(resposta.status),
          provedorStatus: resposta.status,
        },
        { status: 502 },
      );
    }

    const dados =
      (await resposta.json()) as DadosBrasilApi;

    return NextResponse.json({
      empresaEncontrada: true,
      consultaDisponivel: true,
      cnpj,
      empresa: {
        razaoSocial: dados.razao_social ?? "",
        nomeFantasia: dados.nome_fantasia ?? "",
        cep: somenteNumeros(dados.cep ?? ""),
        logradouro: dados.logradouro ?? "",
        numero: dados.numero ?? "",
        complemento: dados.complemento ?? "",
        bairro: dados.bairro ?? "",
        cidade: dados.municipio ?? "",
        uf: dados.uf ?? "",
      },
    });
  } catch (erro) {
    const mensagem =
      erro instanceof Error &&
      erro.name === "AbortError"
        ? "A consulta demorou mais que o esperado. Tente novamente."
        : "O serviço de consulta está temporariamente indisponível.";

    return NextResponse.json(
      { error: mensagem },
      { status: 503 },
    );
  }
}
