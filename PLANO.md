# Plano do site — Fort Paletes

Planejamento de 21/12/2026 (histórico: o site já foi construído e passou por uma rodada de melhorias em 22/12; estado atual em README.md, PENDENCIAS.md e docs/QA.md). Este arquivo é o roteiro da construção e a lista do que
precisa ser validado com o Alex (OCTO) e com a gerência da Fort antes de publicar.

Base: ata da reunião de 08/07 (Marcelo Pépe / Fort, Alex Ribas / OCTO) e levantamento do site atual
(fortpaletes.com.br, WordPress, 6 páginas lidas em 21/12/2026).

---

## 1. Objetivo

Uma **landing page única** que faça o comprador industrial (logística, suprimentos, compras) entender os
modelos, confiar na Fort e **pedir orçamento pelo WhatsApp sem sair da página**, com um **blog técnico** ao
lado para trazer tráfego orgânico (NR, PBR, ISPM-15, tratamento fitossanitário).

Resultados esperados:
- Vídeo institucional da Visualy em destaque no topo (pedido do Marcelo Canoso).
- O comprador diferencia os modelos (duas ou quatro entradas, longarina ou bloco, reversível ou não) antes de orçar.
- Contato a um toque em qualquer ponto da página, principalmente no celular.
- Blog publicado com 3 artigos na entrega e pauta para mais 6.

---

## 2. O que já temos (baixado em `assets/img/`)

| Arquivo | O que é | Qualidade |
|---|---|---|
| `marca/logo.png` | logo colorido, 210×49 | pequeno: pedir o vetor (SVG/AI/PDF) |
| `marca/logo-branco.png` | logo branco, 630×238 | serve para provisório |
| `matriz.jpg` | foto aérea da matriz em Itararé, 1280×720 | boa, mas tem o logo gravado no canto inferior direito: recortar ou pedir a original |
| `linha-montagem.jpg` | linha automática, 528×212 | muito pequena: pedir original |
| `produtos/*.png` | os 10 modelos, recortados em fundo transparente, 450×300 | pequenas e todas na mesma vista diagonal; servem para o seletor provisório |

**Cores da marca** (medidas no logo): verde `#31A457`, grafite `#333333`.
**Fonte do logo:** serifa grossa ("FORT.") com "PALETES" em grotesca fina. O site não precisa copiar a fonte do logo.

---

## 3. Conteúdo levantado do site atual

- **Slogan:** "A Base Forte da Distribuição". Razão social (LinkedIn): Fort Indústria e Comércio de Embalagens Ltda.
- **Unidades:** matriz em Itararé-SP (Rua Vitorino Monteiro, 150, Distrito Industrial, CEP 18464-400), a menos de
  350 km de São Paulo e Curitiba, junto a uma das maiores áreas de reflorestamento do Sudeste. Filial em
  Itatinga-SP, inaugurada em 2016, ~3.600 m² cobertos, certificada ISO 9001:2015.
- **Tecnologia:** linha de montagem automática importada da Europa, em operação em Itararé desde 2011, até
  **450 paletes por hora**. PBR I e II homologados pela ABRAS.
- **Sustentabilidade:** madeira 100% de reflorestamento, certificada FSC; nenhum produto químico na produção;
  todo o resíduo vira biomassa para energia.
- **Modelos (10):**

| Modelo | Entradas | Face | Reversível | Observação |
|---|---|---|---|---|
| Fort 10 | 2 | simples | não | |
| Fort 20 | 2 | dupla | não | reforçado |
| Fort 20 Fechado | 2 | dupla, superior fechada | não | reforçado |
| Fort 30 | 4 | dupla | não | |
| Fort 40 | 2 | dupla | sim | |
| Fort 50 | 4 | dupla | sim | |
| PBR I | — | — | — | padrão ABRAS/IPT |
| PBR II | — | — | — | padrão ABRAS/IPT |
| Europalete | 4 | — | não | padrão EUR 800×1200, pinus |
| Palete Bobina | — | — | — | para bobina de aço |

- **Serviços:** fabricação na planta do cliente ou sob demanda diária (just in time / estoque zero); locação;
  reforma (retirada e devolução, ou na planta do cliente).
- **Missão, visão, 4 valores, política da qualidade:** existem no site atual e serão reaproveitados.
- **Clientes com logo no site atual:** Atacadão, Bayer, BASF, Boehringer Ingelheim, Cacau Show, Cosan, Corteva,
  Eurofarma, Magalu, Natura, Syngenta, Valeo.
- **Contato:** (15) 3532-4754 · WhatsApp (15) 99619-1239 · contato@fortpaletes.com.br · Instagram @fortpaletes ·
  LinkedIn e Facebook.

---

## 4. Divergências e lacunas (validar antes de construir as seções afetadas)

1. **Anos de mercado:** o site diz "mais de 30 anos" em três páginas e "20 anos" na página de tecnologia.
   A ata cita 1984 e 2012 como exemplos de marcos, mas **nenhum dos dois aparece no site**. Precisamos do ano
   de fundação e dos marcos reais para a linha do tempo.
2. **Selo "ISO/Boreal":** não existe "Boreal" no site atual. A hipótese mais provável é o nome do organismo
   certificador (ex.: Bureau Veritas) ter sido mal transcrito. Confirmar com a Catarina: nome do certificador,
   arquivo oficial do selo, posição e tamanho mínimos, e quais unidades estão certificadas (hoje o site só cita
   Itatinga).
3. **Selo FSC:** usar a marca FSC exige o código de licença (FSC-C…) e segue regras de uso da própria FSC. Pedir o
   código e o arquivo oficial. Sem isso, o texto fala de "madeira de reflorestamento certificada" sem o logotipo.
4. **Tratamento fitossanitário (HT / ISPM-15):** a ata quer artigos sobre isso, mas o site atual não diz que a Fort
   faz o tratamento. Confirmar se faz e se é credenciada. Se não fizer, o artigo pode existir (é informativo),
   mas a página não oferece o serviço.
5. **Medidas e carga de cada modelo:** o site só dá a medida da Europalete. Pedir ficha técnica: medidas, carga
   estática/dinâmica, peso, madeira. Diferença entre PBR I e PBR II.
6. **Longarina × bloco (tambor):** pelas fotos, os modelos de 4 entradas usam blocos e os de 2 entradas usam
   longarinas. Confirmar modelo a modelo, porque é exatamente a dúvida que a ata quer resolver.
7. **Itatinga:** endereço completo e telefone da filial.
8. **Banco de imagens da LW:** confirmar direito de uso das fotos e receber os arquivos originais.
9. **Logos de clientes:** já estão no site atual; confirmar que podem continuar (algumas empresas pedem retirada).

---

## 5. Decisões técnicas (propostas)

| Tema | Proposta | Por quê |
|---|---|---|
| Estrutura | **Astro** (site estático) com a landing em `/` e o blog em `/blog/<artigo>` | Página única para conversão + páginas próprias de artigo para o Google indexar. Artigos em Markdown. |
| Estilo | CSS próprio com variáveis (tokens), sem framework | Controle total da identidade e CSS pequeno |
| Script | JavaScript puro, só onde há interação (seletor, vídeo, menu) | Página rápida; tudo legível sem script |
| Imagens | otimização automática do Astro (AVIF/WebP, vários tamanhos) | Celular baixa só o tamanho que usa |
| Fonte | Bricolage Grotesque, hospedada no próprio site, só os pesos usados | Sem dependência do Google Fonts, sem piscar |
| Publicação | prévia na Vercel para a gerência validar; depois apontar o domínio | Validação exigida pela ata antes da publicação oficial |
| URLs antigas | redirecionar `/empresa/`, `/produtos/`, `/sustentabilidade/`, `/tecnologia/`, `/contato/`, `/politica-de-privacidade/` para as âncoras novas (301) | Não perder a posição que o site atual já tem no Google |
| Formulário | enviar para o WhatsApp com a mensagem montada; e-mail como opção (definir serviço) | A ata prioriza WhatsApp; formulário por e-mail exige serviço de envio |
| Medição | GA4 com evento em cada clique de WhatsApp, telefone e e-mail, registrando a seção de origem | Saber qual seção converte |

**Hospedagem e domínio:** confirmar com o Alex quem controla o DNS de fortpaletes.com.br e se a publicação final
fica na Vercel ou em servidor da OCTO.

---

## 6. Direção de arte

Sorteio da skill `design-taste-frontend` (21/12/2026): direção **"Capítulos de cor"** (`colour-chapters`), fonte
**Bricolage Grotesque**, paleta mantida da marca. A ficha completa está em `.taste-skill/direction.json`
(reimprimir com `node ~/.claude/skills/design-taste-frontend/scripts/draw.mjs --show`).

**A ideia:** a página é uma pilha de paletes. Cada seção é um "andar" em cor chapada e de ponta a ponta, tirada
do próprio material da Fort, e as seções encostam umas nas outras sem linha nem sombra, como tábuas.

> Nesta página, **o pinus reflorestado, o verde da marca e o grafite da linha automática** viram **os capítulos
> de cor que se empilham como paletes**.

**Paleta por capítulo** (vizinhos sempre com claridade bem diferente):

| Token | Cor | Uso |
|---|---|---|
| `--grafite` | `#262626` | topo, tecnologia, blog, rodapé (texto `#F4F1EA`) |
| `--papel` | `#F4F1EA` | produtos, qualidade, contato (texto `#1A1A1A`) |
| `--pinus` | `#E6CFA4` (a confirmar contra a madeira das fotos) | sustentabilidade, fundo das fichas dos modelos |
| `--verde-fort` | `#31A457` | serviços, faixa final de orçamento (texto `#111111`; branco **não** passa contraste) |
| `--verde-escuro` | `#1E6B38` | botões com texto branco (contraste ~5:1) |
| `--floresta` | `#14361F` | história (texto `#F4F1EA`) |

**Tipografia:** Bricolage Grotesque, dois pesos (400 texto, 600 títulos), cinco tamanhos no máximo. Títulos com
até duas linhas em qualquer largura. Sem rótulos pequenos em caixa-alta, sem numeração 01/02/03, sem
gradiente, sem sombra em elemento parado, sem cards repetidos com ícone.

**Motivo visual:** a pilha de faixas do topo (as "tábuas") reaparece na linha do tempo e na faixa final.

---

## 7. A página, seção por seção

A ordem segue o raciocínio do comprador: o que é → o que eu compro → o que mais vocês fazem → por que confiar →
como falo com vocês.

| # | Seção | Cor | O que afirma | Prova |
|---|---|---|---|---|
| 1 | Topo com vídeo | grafite | Fabricamos a base da sua distribuição | vídeo da Visualy, 30+ anos, 2 fábricas |
| 2 | Modelos + seletor | papel | Temos o palete certo para a sua carga | 10 modelos com foto e ficha |
| 3 | Serviços | verde Fort | Além de vender, fabricamos na sua planta, alugamos e reformamos | 3 serviços descritos |
| 4 | Tecnologia | grafite | Escala com qualidade constante | 450 paletes/hora, linha europeia desde 2011 |
| 5 | Sustentabilidade | pinus | Madeira que volta a crescer | FSC, sem química, resíduo vira energia |
| 6 | História | floresta | Mais de 30 anos de base | linha do tempo com vídeos |
| 7 | Qualidade e clientes | papel | Grandes operações já se apoiam na Fort | ISO 9001:2015, 12 clientes, valores |
| 8 | Guia técnico (blog) | grafite | Entendemos de norma, não só de madeira | 3 artigos |
| 9 | Contato | papel | Duas fábricas, resposta rápida | endereços, mapa, WhatsApp, telefone |
| 10 | Faixa final | verde Fort | Peça seu orçamento | a faixa inteira é o link do WhatsApp |
| 11 | Rodapé | grafite | — | marca, contatos, redes, privacidade |

### 1. Topo com vídeo (grafite)
- Vídeo da Visualy em tela cheia, mudo e em loop (corte de 10–20 s), com um véu escuro neutro só sob o texto.
- Título: **"A base forte da distribuição."** (29 caracteres, cabe em duas linhas em qualquer tela).
- Frase de apoio: "Paletes de pinus reflorestado, feitos em linha automática em Itararé-SP há mais de 30 anos."
- Ações: botão **"Pedir orçamento no WhatsApp"** e link **"Assistir ao vídeo completo"** (abre o vídeo com som
  numa janela sobre a página).
- Faixa inferior do topo: 4 números (30+ anos · 2 fábricas · 450 paletes/h · 10 modelos) e o selo ISO
  (posição final conforme a Catarina).
- Menu: logo + Modelos, Serviços, Sustentabilidade, História, Blog + botão WhatsApp. No celular vira uma barra
  fixa embaixo com **WhatsApp** e **Ligar**.
- Movimento de assinatura: cada linha do título sobe de trás da própria linha de base ao carregar.

### 2. Modelos + seletor "Encontre o seu palete" (papel) — a interação principal
- Três perguntas com botões grandes (dá para o polegar):
  1. Quantas entradas para o garfo? **2 / 4 / tanto faz**
  2. Precisa usar dos dois lados (reversível)? **Sim / Não / tanto faz**
  3. Para que uso? **Uso geral · Padrão supermercado (PBR) · Exportação (Euro) · Bobina de aço**
- Os 10 modelos ficam visíveis o tempo todo; os que não atendem esmaecem. Cada ficha: foto, nome, entradas,
  face, reversível, medida, e o botão **"Orçar este modelo"**, que abre o WhatsApp com a mensagem pronta:
  *"Olá! Vim pelo site e quero orçamento do Fort 30. Quantidade aproximada: ___. Cidade de entrega: ___."*
- Abaixo, um **desenho técnico em código** (não foto) comparando **longarina × bloco (tambor)** e **2 × 4
  entradas**, a dúvida citada na ata.
- Sem JavaScript: aparece a tabela completa dos 10 modelos.
- Celular: perguntas em linha rolável, fichas em lista com foto à esquerda.

### 3. Serviços (verde Fort)
Lista em formato de cartaz, uma linha grande por serviço, com o detalhe à direita:
- **Fabricação na sua planta** — produção dentro da operação do cliente, sem estoque parado.
- **Just in time** — produção conforme a demanda diária, estoque zero.
- **Locação** — menos custo e menos espaço ocupado.
- **Reforma** — retirada e devolução no prazo, ou reforma na planta do cliente sem frete.
Cada linha leva ao WhatsApp com a mensagem do serviço.

### 4. Tecnologia (grafite)
Um número ocupa a tela: **450**/h. Legenda: "Capacidade da linha automática importada da Europa, em operação em
Itararé desde 2011." Ao lado, a foto ou um trecho de vídeo da linha (pedir original). PBR I e II homologados
pela ABRAS. Segunda fábrica em Itatinga (2016, 3.600 m²).

### 5. Sustentabilidade (pinus)
Título: **"Madeira que volta a crescer."** Três fatos grandes: 100% reflorestamento certificado FSC · nenhum
produto químico na produção · todo resíduo vira biomassa para energia. Uma foto de floresta de pinus (gerada
como ambiente, ver prompts) e o selo FSC se a licença for confirmada. Fechamento com a frase do site atual:
"crescimento sustentável é o nosso forte".

### 6. História — linha do tempo (floresta)
- No computador: faixa horizontal com rolagem lateral; cada marco é uma "tábua" com ano grande, uma frase e uma
  foto ou trecho de vídeo da Visualy. No celular: lista vertical.
- Marcos confirmados até agora: **2011** linha automática europeia em Itararé · **2016** filial de Itatinga ·
  certificação ISO 9001:2015 (ano a confirmar). Faltam: fundação, mudanças de sede, primeiros grandes clientes,
  certificação FSC. **Seção bloqueada até a Fort mandar os marcos.**

### 7. Qualidade e clientes (papel)
Selo ISO 9001:2015 em destaque, política da qualidade resumida, os 4 valores (Pessoas em primeiro lugar ·
Qualidade de produtos e serviços · Segurança é inegociável · Responsabilidade em toda decisão), missão e visão
curtas. Logos dos 12 clientes em uma cor só, em grade sem molduras.

### 8. Guia técnico — blog (grafite)
Três artigos mais recentes, com capa, título e tempo de leitura, e link **"Ver todos os artigos"**.
Pauta inicial (cada afirmação normativa conferida na fonte oficial antes de publicar):
1. Palete PBR: medidas, padrão ABRAS e quando usar
2. Palete de longarina ou de bloco: como escolher
3. ISPM-15 e tratamento fitossanitário para exportação (depende do item 4 das lacunas)
4. NR-11: armazenagem e movimentação segura com paletes
5. Locação ou compra de paletes: comparando o custo total
6. Reforma de paletes: quando compensa
7. Europalete × PBR: diferenças para quem exporta
8. Madeira certificada FSC: o que significa na cadeia de suprimentos
9. Palete para bobina de aço: requisitos de carga

Cada artigo termina com chamada ao seletor de modelos e ao WhatsApp. Marcação de artigo para o Google
(Article, autor, data) e índice no `sitemap.xml`.

### 9. Contato (papel)
Duas colunas, uma por unidade (Itararé e Itatinga), com endereço, telefone e mapa estático que abre o Google
Maps. Formulário curto: nome, empresa, modelo (lista com os 10 + "não sei"), quantidade por mês, cidade de
entrega, telefone → monta a mensagem e abre o WhatsApp. E-mail e redes abaixo.

### 10. Faixa final (verde Fort)
A faixa inteira é um link para o WhatsApp, com uma palavra enorme: **"Orçar"**. Frase no canto: "Fale com o
comercial agora e receba o orçamento pelo WhatsApp."

### 11. Rodapé (grafite)
"FORT." grande na largura toda, contatos das duas unidades, links das seções e do blog, redes, CNPJ (pedir),
política de privacidade e crédito das imagens usadas.

---

## 8. Responsividade

| Largura | Tratamento |
|---|---|
| 390 (celular) | composição própria, não a do computador encolhida: barra fixa inferior WhatsApp + Ligar, seletor em linha rolável, linha do tempo vertical, números em grade 2×2 |
| 768 (tablet) | seletor com perguntas lado a lado, fichas em 2 colunas |
| 1024–1440 | grade de 12 colunas, margens de 24–32 px |
| 1920+ | conteúdo limitado a ~1680 px, cores continuam de ponta a ponta |

Detalhes de celular (skill `mobile-native`): altura com `100svh` (sem o pulo da barra do navegador), áreas de
toque de 44 px ou mais, campos do formulário com 16 px (o iPhone não dá zoom), respeito à área segura do
iPhone na barra fixa, sem efeito de hover preso ao tocar.

**Vídeo no celular:** pedir à Visualy um corte vertical (9:16) do loop. Sem ele, o vídeo horizontal é
recortado pelo centro, com ponto de foco definido.

---

## 9. Desempenho e acessibilidade (metas)

- **LCP abaixo de 2,5 s em 4G**: a imagem de capa do vídeo (AVIF, ~120 KB) é o que carrega primeiro; o vídeo
  só baixa depois e não toca com "economia de dados" ligada nem com movimento reduzido.
- Loop do topo: 1280×720, H.264 + WebM, até ~3 MB, sem áudio. Vídeo completo com som só ao clicar.
- JavaScript total abaixo de 30 KB. CLS zero (toda imagem com largura e altura).
- Lighthouse 90+ em desempenho, acessibilidade, boas práticas e SEO, no celular.
- Contraste AA em todos os campos de cor (ver nota do verde na seção 6), foco visível, navegação por teclado
  no seletor e na linha do tempo, textos alternativos em todas as fotos.
- `prefers-reduced-motion`: tudo aparece sem deslocamento.

---

## 10. SEO

- Título e descrição por página; Open Graph com imagem montada em HTML (logo + foto real), não gerada por IA.
- Dados estruturados: Organization, LocalBusiness para cada unidade, Article nos posts.
- Redirecionamentos 301 das URLs antigas (seção 5).
- `sitemap.xml`, `robots.txt`, Google Search Console e Perfil da Empresa no Google com o site novo.
- Palavras-chave base: palete de madeira, palete PBR, europalete, palete para bobina, locação de paletes,
  reforma de paletes, fabricante de paletes SP, Itararé, Itatinga.

---

## 11. Skills para a construção

Ordem de prioridade quando divergirem (regra global): identidade e requisitos do cliente → `impeccable` →
`design-taste-frontend` → demais.

| Etapa | Skill | Para quê |
|---|---|---|
| Direção e montagem | `design-taste-frontend` | já sorteada; seguir a ficha, depois `lint.mjs` e `inspect.mjs` em 1440/768/390 com capturas |
| Acabamento visual | `high-end-visual-design` | espaçamento, peso, detalhe que dá cara de agência |
| Responsividade e auditoria | `impeccable` | adaptar por largura, hierarquia, estados de erro do formulário, acessibilidade |
| Celular | `mobile-native` | `svh`, área segura, toque, zoom de campos, barra fixa |
| Movimento | `animate` → `animation-performance` → `review-animations` | título mascarado, entradas por seção, vídeo sem travar a rolagem |
| Detalhes de interação | `emil-design-eng` | botões, seletor, troca de estados |
| Dados extremos | `break-ui` | seletor e cards do blog com nome longo, filtro sem resultado |
| Acessibilidade | `accessibility-audit`, `accessibility-scan`, `accessibility-fix` (AccessLint) | revisão automática WCAG |
| Diretrizes web | `web-design-guidelines` (Vercel) | checagem final de boas práticas |

As skills de acessibilidade e `web-design-guidelines` já foram revisadas e estão em
`../nrt-site/.claude/skills/` (origem e commit em `FONTES.md` de lá). Proposta: copiar essas seis para
`fortpaletes-site/.claude/skills/` no início do desenvolvimento.

---

## 12. Cronograma (7 dias, conforme a ata)

| Dia | Entrega | Depende de |
|---|---|---|
| 1 | projeto Astro, tokens, topo com vídeo provisório, menu e barra do celular | — |
| 2 | modelos + seletor + desenho longarina × bloco | ficha técnica (ou provisório marcado) |
| 3 | serviços, tecnologia, sustentabilidade | selo FSC, foto da linha |
| 4 | história, qualidade e clientes, contato, faixa final, rodapé | marcos da história, selo ISO, dados de Itatinga |
| 5 | blog: estrutura + 3 artigos com fonte oficial | lacuna 4 (HT/ISPM-15) |
| 6 | responsividade, movimento, acessibilidade, desempenho, redirecionamentos | — |
| 7 | prévia publicada para a gerência validar | — |

O que faltar do cliente entra provisório e **marcado na página da prévia** (ex.: "Marco a confirmar"), para a
gerência ver exatamente o que falta.

---

## 13. Lista para pedir ao Alex / à Fort

- [ ] Vídeo da Visualy: arquivo original (1080p ou 4K), corte curto sem trilha para o loop (10–20 s), corte
      vertical 9:16, e trechos que possam ilustrar os marcos da história
- [ ] Logo em vetor (SVG, AI ou PDF)
- [ ] Ano de fundação e marcos da história, com fotos antigas se houver
- [ ] Selo ISO: arquivo oficial, nome do certificador, posição e tamanho (Catarina)
- [ ] Código de licença FSC e arquivo do selo
- [ ] Ficha técnica dos 10 modelos (medidas, carga, peso) e diferença entre PBR I e II
- [ ] Confirmação: longarina ou bloco em cada modelo
- [ ] Se faz tratamento fitossanitário HT / ISPM-15 e se é credenciada
- [ ] Banco de imagens da LW (originais) e direito de uso
- [ ] Fotos originais da matriz (sem o logo gravado) e da linha automática
- [ ] Endereço e telefone de Itatinga; CNPJ para o rodapé
- [ ] Autorização para manter os logos dos clientes
- [ ] Quem controla o domínio e o DNS; onde publicar
- [ ] E-mail que recebe o formulário; conta GA4 / Google Ads, se houver
- [ ] Quem aprova os artigos do blog e com que frequência publicar
- [ ] Texto da política de privacidade atual (para reaproveitar)
