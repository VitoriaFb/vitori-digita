import { describe, expect, it } from "vitest";
import { whatsappUrl } from "@/lib/whatsapp";

describe("Contato pelo WhatsApp", () => {
  it("abre o número da Vitória com a mensagem pronta para o visitante enviar", () => {
    const url = new URL(whatsappUrl);
    expect(url.origin + url.pathname).toBe("https://wa.me/5519982475684");
    expect(url.searchParams.get("text")).toBe("Olá, Vitória! Vim pelo seu site e gostaria de conversar sobre uma solução digital para o meu negócio.");
  });
});