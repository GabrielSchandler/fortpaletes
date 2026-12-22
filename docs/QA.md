# Relatório de QA — prévia de 22/12/2026

Medido em servidor local (`python -m http.server`), Chrome headless, sem cache de CDN. Os números de produção podem variar:
repetir o Lighthouse no endereço publicado antes do aceite. Nada abaixo é estimativa.

## Lighthouse (v do `npx`, 22/12/2026)
| | Performance | Acessibilidade | Boas práticas | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| Mobile (simulado 4G lento) | 99 | 100 | 100 | 69* | 2,0 s | 0 | 0 ms |
| Desktop | 100 | 100 | 100 | 69* | 0,6 s | 0 | 0 ms |

\* O único item reprovado em SEO é "página bloqueada para indexação", **proposital** na prévia (`noindex` + `robots.txt`).
Com `FORT_PUBLICAR=1` o SEO mede **100**. Meta do relatório: Performance 90+ mobile, demais 95+, LCP ≤ 2,5 s, CLS ≤ 0,1: atendida.
INP não é medido em laboratório: acompanhar com dado real depois de publicar.

## axe-core (WCAG 2.0/2.1/2.2 A e AA + boas práticas)
0 violações em: início (desktop e celular, inclusive com filtro ativo e erros do formulário visíveis), blog, política de privacidade e 404.
Revisão manual de acessibilidade (leitor de tela real) continua recomendada.

## Seletor de modelos (`node scripts/validar.mjs`)
- 45 combinações de filtro: nenhum modelo com dado desconhecido é marcado como compatível; nenhum é excluído sem contradição.
- 4 entradas: **3 confirmados** (Fort 30, Fort 50, Europalete) + **3 a validar** (PBR I, PBR II, Palete Bobina). Antes: "6 modelos atendem".
- 4 entradas + reversível: 1 confirmado (Fort 50) + 3 a validar. 4 entradas + reversível + EUR: sem resultado, com contato com especialista.
- Testado também no navegador: estado inicial, grupo "a validar", incompatíveis ocultos (não ocupam altura), "Limpar seleção", "Orçar este modelo" preenchendo o formulário.

## Formulário
- Vazio: erros de nome e telefone, foco no primeiro campo, nada é aberto.
- Telefone curto, celular sem o 9, quantidade zero ou com texto, e-mail incompleto: bloqueados com mensagem. `+55` e formatação são aceitos.
- Válido: abre `wa.me/5515996191239?text=...` com nome, empresa, telefone, e-mail, produto ou serviço, quantidade, cidade e observações.
- `dataLayer`: só `orcamento_iniciado` com canal e produto. Verificado que não contém nome, telefone, e-mail nem cidade.

## Larguras testadas: 320, 390, 768, 1024, 1440 e 1920 px
Sem rolagem horizontal; título do topo em 2 linhas; botão "Solicitar orçamento" acima da dobra; menu abre e fecha com Esc devolvendo o foco;
nenhuma imagem quebrada; nenhum erro de console. Página: ~13.100 px em 1440 (era ~13.300), seção de modelos 2.700 px (era mais de 3.000).

## Inspetor de design (skill design-taste-frontend)
0 falhas. Avisos defendidos: catálogo de 10 modelos em grade de cartões (conteúdo real); tamanhos de fonte decorativos
("450/h" gigante, "FORT." do rodapé); sem vídeo (aguarda a Visualy).

## Não testado
- Redirecionamentos do `vercel.json` (só existem na Vercel): testar `/empresa`, `/produtos`, `/tecnologia`, `/contato`, `/sustentabilidade` após o deploy da prévia.
- Envio real pelo WhatsApp (o teste intercepta `window.open`). Leitor de tela real. Dados reais de campo (INP).
