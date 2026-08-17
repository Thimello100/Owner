const PESOS_PRIMEIRO_DIGITO = [
  5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2,
];

const PESOS_SEGUNDO_DIGITO = [
  6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2,
];

export function normalizarCnpj(valor: string) {
  return valor
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 14);
}

export function formatarCnpj(valor: string) {
  const cnpj = normalizarCnpj(valor);

  if (cnpj.length <= 2) {
    return cnpj;
  }

  if (cnpj.length <= 5) {
    return `${cnpj.slice(0, 2)}.${cnpj.slice(2)}`;
  }

  if (cnpj.length <= 8) {
    return `${cnpj.slice(0, 2)}.${cnpj.slice(2, 5)}.${cnpj.slice(5)}`;
  }

  if (cnpj.length <= 12) {
    return `${cnpj.slice(0, 2)}.${cnpj.slice(2, 5)}.${cnpj.slice(5, 8)}/${cnpj.slice(8)}`;
  }

  return `${cnpj.slice(0, 2)}.${cnpj.slice(2, 5)}.${cnpj.slice(5, 8)}/${cnpj.slice(8, 12)}-${cnpj.slice(12)}`;
}

function valorCaractere(caractere: string) {
  if (/[0-9]/.test(caractere)) {
    return Number(caractere);
  }

  // Regra oficial: valor ASCII do caractere menos 48.
  // A = 65 - 48 = 17.
  return caractere.charCodeAt(0) - 48;
}

function calcularDigito(base: string, pesos: number[]) {
  const soma = base.split("").reduce(
    (total, caractere, indice) =>
      total + valorCaractere(caractere) * pesos[indice],
    0,
  );

  const resto = soma % 11;

  return resto < 2 ? 0 : 11 - resto;
}

export function cnpjValido(valor: string) {
  const cnpj = normalizarCnpj(valor);

  if (cnpj.length !== 14) {
    return false;
  }

  if (!/^[A-Z0-9]{12}[0-9]{2}$/.test(cnpj)) {
    return false;
  }

  const base = cnpj.slice(0, 12);
  const primeiroDigito = calcularDigito(
    base,
    PESOS_PRIMEIRO_DIGITO,
  );

  const segundoDigito = calcularDigito(
    base + primeiroDigito,
    PESOS_SEGUNDO_DIGITO,
  );

  return cnpj === `${base}${primeiroDigito}${segundoDigito}`;
}
