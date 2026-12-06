/* ============================================================
   LP +50 Receitas de Cerveja Feita em Casa: TUDO O QUE SE TROCA FICA AQUI.
   Vale para a index (/) e para a página de saída (/promo).
   Links da Wiapy: rode  node _geracao/ligar-checkout.cjs  (lê entregaveis/cerveja-caseira/checkout-links.json)
   ou troque à mão as 3 linhas do CHECKOUT. Enquanto um link não começar com https, o botão dele leva aos planos
   e o back redirect fica desligado.
   Pixel da Meta: NÃO vai aqui. Ele chega pelo script da Cashflow (no <head> das 2 páginas, marcado TROCAR-CASHFLOW).
   ============================================================ */
window.PRECO = { basico: '17,90', completo: '27,90', ancora: '47', saida: '9,90' };
window.CHECKOUT = {
  basico:   'https://pay.wiapy.com/ZJNdH0kGwou',     // Wiapy, R$ 17,90 (as 50 receitas)
  completo: 'https://pay.wiapy.com/9dFl4UQPl4',   // Wiapy, R$ 27,90 (receitas + 3 bônus)
  back:     'https://pay.wiapy.com/r0xSSo3-X6G'       // Wiapy, R$ 9,90 (só no botão da /promo)
};
window.UTMIFY_PIXEL_ID = 'TROCAR-UTMIFY';
window.LINK_SAIDA = '/promo';   // back redirect: página de saída com o R$ 9,90
