import { describe, expect, it } from "vitest";

import {
  ANNUAL_READING,
  CONSULTATIONS,
  GENERAL_WHATSAPP_URL,
  PHONE_WHATSAPP_URL,
  PROMOTION_ENABLED,
  QUESTION_PACKS,
  WHATSAPP_NUMBER,
  getOfferPrice,
  offerWhatsappUrl,
} from "@/lib/offerings";

describe("Preços e promoção de Natal", () => {
  it("mantém a promoção ligada na configuração inicial", () => {
    expect(PROMOTION_ENABLED).toBe(true);
  });

  it("aplica os cinco preços promocionais informados quando a promoção está ligada", () => {
    expect(CONSULTATIONS.map((offer) => getOfferPrice(offer, true))).toEqual([
      17.5, 17.5, 22.5, 35, 50,
    ]);
  });

  it("restaura os cinco preços normais quando a promoção está desligada", () => {
    expect(CONSULTATIONS.map((offer) => getOfferPrice(offer, false))).toEqual([
      35, 35, 45, 70, 100,
    ]);
  });

  it("aplica os preços promocionais das perguntas avulsas", () => {
    expect(QUESTION_PACKS.map((offer) => getOfferPrice(offer, true))).toEqual([
      10, 15, 22.5, 35,
    ]);
  });

  it("restaura os preços normais das perguntas avulsas", () => {
    expect(QUESTION_PACKS.map((offer) => getOfferPrice(offer, false))).toEqual([
      20, 30, 45, 70,
    ]);
  });

  it("mantém a Tiragem Anual 2027 em R$ 100 nos dois estados", () => {
    expect(getOfferPrice(ANNUAL_READING, true)).toBe(100);
    expect(getOfferPrice(ANNUAL_READING, false)).toBe(100);
  });

  it("abre o WhatsApp da Rebeca com consulta e preço promocional na mensagem", () => {
    const url = new URL(offerWhatsappUrl(CONSULTATIONS[0]!, true));

    expect(url.hostname).toBe("wa.me");
    expect(url.pathname).toBe("/5565981202404");
    expect(url.searchParams.get("text")).toBe(
      "Olá, Rebeca! Vim pelo site e quero a consulta Amor e Relacionamentos por R$ 17,50.",
    );
  });

  it("leva cada botão de WhatsApp ao número da Rebeca com a mensagem "Vim pelo site"", () => {
    const urls = [
      GENERAL_WHATSAPP_URL,
      PHONE_WHATSAPP_URL,
      ...CONSULTATIONS.map((offer) => offerWhatsappUrl(offer)),
      ...QUESTION_PACKS.map((offer) => offerWhatsappUrl(offer)),
      offerWhatsappUrl(ANNUAL_READING),
    ];

    expect(urls).toHaveLength(12);

    urls.forEach((url) => {
      const parsed = new URL(url);
      expect(parsed.hostname).toBe("wa.me");
      expect(parsed.pathname).toBe(`/${WHATSAPP_NUMBER}`);
      expect(parsed.searchParams.get("text")).toContain("Vim pelo site");
    });
  });
});
