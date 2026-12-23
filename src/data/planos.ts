// Planos do Agende Já (tabela plano_plataforma, lida em 20/10/2026). Preço muda aqui e só aqui.

export interface Plano {
  id: string;
  nome: string;
  preco: number;
  /** Máximo de profissionais ativos. */
  profissionais: number;
  resumo: string;
  destaque?: boolean;
  /** Preço que a promoção guarda na conta de quem se cadastra até `PROMOCAO.cadastroAte`. */
  precoPromocao: number;
}

export const DIAS_TESTE = 30;

/**
 * Promoção de férias, decidida pelo dono em 23/12/2026: quem cria a conta até 31/01/2027 (ou já
 * está em teste) guarda o `precoPromocao` do plano enquanto for assinante e mantém os 30 dias
 * grátis. O app não aplica sozinho: a equipe grava esse valor na adesão ao assinar pelo WhatsApp.
 * NUNCA escrever "metade" ou "50%": R$ 47 é 70% de R$ 67.
 *
 * DESLIGAR EM 01/02/2027: trocar por `null` e publicar. Faixa, preços e textos voltam ao normal.
 *
 * Antes dela houve a Black Friday (até 07/12/2026: R$ 37 / 67 / 97 para sempre). As contas criadas
 * até 07/12 continuam com aquele preço, gravado pela equipe ao assinar.
 */
export const PROMOCAO: { nome: string; cadastroAte: string; aPartirDe: string } | null = {
  nome: 'Promoção de férias',
  cadastroAte: '31/01/2027',
  aPartirDe: 'R$ 47',
};

export const planos: Plano[] = [
  {
    id: 'solo',
    nome: 'Solo',
    preco: 67,
    profissionais: 1,
    resumo: 'Para quem atende sozinho.',
    destaque: true,
    precoPromocao: 47,
  },
  {
    id: 'profissional',
    nome: 'Profissional',
    preco: 97,
    profissionais: 3,
    resumo: 'Para uma equipe pequena.',
    precoPromocao: 67,
  },
  {
    id: 'barber-pro',
    nome: 'Barber Pro',
    preco: 147,
    profissionais: 10,
    resumo: 'Para a casa com várias cadeiras.',
    precoPromocao: 97,
  },
];

export function rotuloProfissionais(p: Plano): string {
  return p.profissionais === 1 ? '1 profissional ativo' : `Até ${p.profissionais} profissionais ativos`;
}

export const precoFormatado = (p: Plano) => `R$ ${p.preco}`;
