// Medição da página (BRIEFING §12). Sem id, nada de pixel nem de aviso de cookies, e a
// página de privacidade não menciona o que está desligado: o texto acompanha o que o
// site faz.

/** Id do Pixel "Agende Já" no Gerenciador de Eventos da Meta. `null` desliga o da Meta. */
export const META_PIXEL_ID: string | null = "1835187727610867";

/**
 * Código do Pixel "Agende Já" do TikTok (conta de anúncios Mafre Soluções, criado pela
 * API em 04/12/2026, id 7715423115077599240), para os anúncios do Agende Já lá. Entra
 * no mesmo aviso de cookies do Meta Pixel. `null` desliga o do TikTok.
 */
export const TIKTOK_PIXEL_ID: string | null = "DC9B2TBC77U0KGL47U40";

/** Há alguma tag de anúncio ligada: é o que faz aparecer o aviso e as "Preferências de cookies". */
export const ANUNCIOS = META_PIXEL_ID !== null || TIKTOK_PIXEL_ID !== null;
