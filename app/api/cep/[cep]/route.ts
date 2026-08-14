import { NextResponse } from "next/server";

type ViaCepResponse = {
  erro?: boolean;
  cep?: string;
  logradouro?: string;
  complemento?: string;
  bairro?: string;
  localidade?: string;
  uf?: string;
};

export async function GET(
  _request: Request,
  context: { params: Promise<{ cep: string }> },
) {
  const { cep } = await context.params;
  const cleanCep = cep.replace(/\D/g, "");

  if (cleanCep.length !== 8) {
    return NextResponse.json(
      { error: "CEP deve conter 8 números." },
      { status: 400 },
    );
  }

  try {
    const response = await fetch(
      `https://viacep.com.br/ws/${cleanCep}/json/`,
      {
        headers: {
          Accept: "application/json",
        },
        next: {
          revalidate: 86400,
        },
      },
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: "Não foi possível consultar o CEP." },
        { status: 502 },
      );
    }

    const data = (await response.json()) as ViaCepResponse;

    if (data.erro) {
      return NextResponse.json(
        { error: "CEP não encontrado." },
        { status: 404 },
      );
    }

    return NextResponse.json({
      cep: data.cep ?? "",
      logradouro: data.logradouro ?? "",
      complemento: data.complemento ?? "",
      bairro: data.bairro ?? "",
      cidade: data.localidade ?? "",
      uf: data.uf ?? "",
    });
  } catch {
    return NextResponse.json(
      {
        error:
          "Não foi possível consultar o CEP agora. Preencha o endereço manualmente.",
      },
      { status: 502 },
    );
  }
}