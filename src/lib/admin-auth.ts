import { NextRequest, NextResponse } from "next/server";

export function verificarAcessoAdmin(
  request: NextRequest,
): NextResponse | null {
  const chaveConfigurada = process.env.ADMIN_API_KEY?.trim();

  if (!chaveConfigurada) {
    return NextResponse.json(
      { erro: "ADMIN_API_KEY não configurada no servidor." },
      { status: 503 },
    );
  }

  const chaveInformada = request.headers.get("x-admin-api-key");

  if (!chaveInformada || chaveInformada !== chaveConfigurada) {
    return NextResponse.json(
      { erro: "Acesso administrativo não autorizado." },
      { status: 401 },
    );
  }

  return null;
}
