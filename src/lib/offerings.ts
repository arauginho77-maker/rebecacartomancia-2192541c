export const WHATSAPP_NUMBER = "5565981202404";
export const DISPLAY_PHONE = "(65) 98120-2404";

// Controle único da promoção: true exibe a faixa e os preços promocionais;
// false remove a faixa, os preços riscados e restaura os valores normais.
export const PROMOTION_ENABLED = true;

export type Offering = {
  name: string;
  regularPrice: number;
  promotionalPrice: number;
  duration?: string;
};

export const CONSULTATIONS: Offering[] = [
  { name: "Amor e Relacionamentos", regularPrice: 35, promotionalPrice: 17.5 },
  { name: "Trabalho e Dinheiro", regularPrice: 35, promotionalPrice: 17.5 },
  { name: "Leitura Geral", duration: "30 min", regularPrice: 45, promotionalPrice: 22.5 },
  { name: "Leitura Completa", duration: "1h", regularPrice: 70, promotionalPrice: 35 },
  { name: "Leitura Aprofundada", duration: "1h30", regularPrice: 100, promotionalPrice: 50 },
];

export const QUESTION_PACKS: Offering[] = [
  { name: "1 pergunta", regularPrice: 20, promotionalPrice: 10 },
  { name: "3 perguntas", regularPrice: 30, promotionalPrice: 15 },
  { name: "5 perguntas", regularPrice: 45, promotionalPrice: 22.5 },
  { name: "10 perguntas", regularPrice: 70, promotionalPrice: 35 },
];

export const ANNUAL_READING: Offering = {
  name: "Tiragem Anual 2027",
  regularPrice: 100,
  promotionalPrice: 100,
};

export function getOfferPrice(offering: Offering, promotionEnabled = PROMOTION_ENABLED) {
  return promotionEnabled ? offering.promotionalPrice : offering.regularPrice;
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  })
    .format(value)
    .replace(/\u00a0/g, " ");
}

export function whatsappUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function offerWhatsappUrl(offering: Offering, promotionEnabled = PROMOTION_ENABLED) {
  const price = formatPrice(getOfferPrice(offering, promotionEnabled));
  return whatsappUrl(
    `Olá, Rebeca! Vim pelo site e quero a consulta ${offering.name} por ${price}.`,
  );
}

export const GENERAL_WHATSAPP_URL = whatsappUrl(
  "Olá, Rebeca! Vim pelo site e quero escolher uma consulta.",
);

export const PHONE_WHATSAPP_URL = whatsappUrl(
  "Olá, Rebeca! Vim pelo site e quero saber mais sobre a consulta por ligação.",
);
