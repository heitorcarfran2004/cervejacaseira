# LP: +50 Receitas de Cerveja Feita em Casa (Método do Galão)

Montada em 06/12/2026 pelo Webdesigner, no molde da LP do vinho (`funis/vinho-caseiro`). No ar em https://cervejacaseira.vercel.app
(projeto Vercel `cervejacaseira`, ligado ao repo GitHub `heitorcarfran2004/cervejacaseira`: **todo push na main publica**).

- **Tudo o que se troca fica em `config.js`**: preços (17,90 / 27,90 / âncora 47 / saída 9,90), os 3 links da Wiapy, UTMify.
  - Links do Cadastrador: `node _geracao/ligar-checkout.cjs` (lê `entregaveis/cerveja-caseira/checkout-links.json`) e publicar.
- **Pixel da Meta NÃO vai na página**: vem pelo script da Cashflow, a colar no `<head>` das 2 páginas no lugar do comentário `TROCAR-CASHFLOW`
  (no index, edite `_geracao/head.part` e rode `node _geracao/montar.cjs`).
- **O index.html é gerado**: `node _geracao/montar.cjs` junta `head.part` + CSS do molde com a paleta da cerveja + `body.part` + `fim.part`.
  Edite as partes, não o index. (`_geracao` não vai pro GitHub: fica só no disco.)
- **Imagens:** `node _geracao/imagens.cjs` (páginas reais de `Downloads/Cerveja Caseira/entregável/paginas-pdf`, p-01 = capa, p-(N+1) = receita N;
  fotos de `criativos/Imagens`). Medalhões do método: recortes da receita 20 + o galão com balão da foto TC-G12.
- **Rodar local:** `node servidor.cjs` → http://localhost:4241 · **Conferir:** `node conferir.cjs`
- **Publicar:** `node scripts/publicar-site.cjs funis/cerveja-caseira "o que mudou"` (da raiz do projeto).

## Falta
- [x] Links da Wiapy ligados em 06/12 (básico ZJNdH0kGwou · completo 9dFl4UQPl4 · saída r0xSSo3-X6G).
- [ ] Script da Cashflow da oferta da cerveja (traz o pixel da Meta).
- [ ] UTMify: ID do pixel em `config.js` (o repasse de UTMs já funciona).
- [ ] **Os 3 bônus ainda não existem** (Tabela do Gás por Garrafa, Deu Errado e Agora?, Onde Comprar Malte, Lúpulo e Fermento): fila do Entregador.
      Na página estão com ícone no lugar da capa; quando houver capa, trocar `.capa-ic` por `<img>`.
- [ ] Depoimentos reais: nenhuma seção (prova não se inventa).
