# Pendências para a versão final

Atualizado em 22/12/2026. Regra: **dado não confirmado não vai ao ar.** Enquanto a Fort não confirmar, o site fica sem a afirmação
(ou marca "consulte") e o item permanece aqui.

Prioridade: **P0** bloqueia a publicação; **P1** melhora muito, mas o site sai sem; **P2** evolução.

## Do que o site depende da Fort / OCTO

| # | Prio | Item | Hoje no site | Quem |
|---|---|---|---|---|
| 1 | P0 | **Ano de fundação e tempo de experiência.** O site antigo diz "mais de 30 anos" e "20 anos" (página de tecnologia); o LinkedIn informa fundação em 1998 | Nenhum número de anos. O marco inicial da linha do tempo é só "Itararé" | Fort |
| 2 | P0 | **ISO 9001:2015**: certificado, escopo, validade e unidade (o site diz Itatinga) e autorização do selo (Catarina / Boreal) | Texto "ISO 9001:2015 ... fábrica de Itatinga", sem selo | Fort |
| 3 | P0 | **FSC**: código/licença e permissão de uso da marca | Removido. Texto fala só em "madeira de reflorestamento" | Fort |
| 4 | P0 | **Homologação PBR (ABRAS/IPT)** e posição sobre **HT/ISPM-15** | "Padrão ABRAS/IPT"; sem afirmar homologação nem tratamento | Fort |
| 5 | P0 | **Afirmações ambientais** ("100%", "sem produtos químicos", "todo resíduo vira biomassa") | Versões moderadas. "Resíduo industrial aproveitado como biomassa" ainda precisa de confirmação | Fort |
| 6 | P0 | **Fichas técnicas** dos 10 modelos: entradas, face, reversibilidade, medidas, madeira, carga estática/dinâmica, peso | PBR I, PBR II e Palete Bobina sem entradas/reversibilidade: aparecem em "a validar" no seletor. Sem medidas nem carga em nenhum modelo | Fort |
| 7 | P0 | **CNPJ, razão social** e dados da filial de **Itatinga** (endereço, telefone) | Rodapé com razão social, sem CNPJ. Itatinga "em atualização" | Fort |
| 8 | P0 | Autorização para divulgar os **nomes/logos dos clientes** | Nomes em texto (Atacadão, Bayer, BASF, ...). Sem logos | Fort |
| 9 | P0 | **Aceite formal** da gerência, **DNS**, Search Console e GA4 (quem responde) | Prévia com `noindex` | Fort / OCTO |
| 10 | P1 | **Vídeo institucional** da Visualy (loop 10–20 s sem áudio + completo; cortes horizontal e vertical) | Foto aérea no topo | Visualy |
| 11 | P1 | **Fotos profissionais**: duas fábricas, linha automática, pátio, equipe, processos, os 10 modelos em alta resolução e fundo claro | Fotos de 450 px do site antigo; a da Europalete traz a marca EPAL; a aérea tem o logo gravado no canto | Fort |
| 12 | P1 | **Marcos históricos** com imagens (2011 e 2016 vêm do site antigo, confirmar) | 2011 e 2016 mantidos, sem foto | Fort |
| 13 | P1 | **Indicadores** de produção: "450/h" vale só para Itararé? Número de fábricas, clientes | "Até 450 paletes/h na linha de Itararé" | Fort |
| 14 | P1 | Contatos comerciais: canal que recebe os orçamentos, critérios e responsável | WhatsApp (15) 99619-1239, telefone (15) 3532-4754, e-mail do site antigo | Fort |
| 15 | P1 | **Revisão dos 3 artigos** (normas, medidas) e da **política de privacidade** (LGPD, analytics, WhatsApp) | Rascunhos com aviso visível | Fort / jurídico |
| 16 | P1 | Locação e reforma: modelo de contratação e o que é feito no cliente | Texto do site antigo, sem promessa de economia | Fort |
| 17 | P2 | Se a Fort quiser lead **registrado** (confirmação de recebimento, rastreio): backend/CRM | Hoje o formulário só prepara a mensagem no WhatsApp ou e-mail | Fort / OCTO |

## Como cada item destrava no site

- Número de anos, FSC, "100%": editar `index.html` (texto livre) e retirar a linha correspondente de `scripts/validar.mjs` (lista "Conteúdo sem aprovação").
- Fichas técnicas: trocar `'?'` por `'2'`/`'4'` e `'sim'`/`'nao'` em `conteudo/dados.mjs`, rodar `node scripts/montar.mjs`. O modelo sai de "a validar" sozinho.
- CNPJ: preencher `CONTATO.cnpj` em `dados.mjs`; o rodapé passa a mostrar.
- Fotos/vídeo: salvar nos caminhos do `README.md` e rodar o montador.

## Decisões tomadas sem a Fort (registro)
- Cor do papel mantida em `#f1f1ed` (o relatório sugeria `#F4F1EA`, que o inspetor de design acusou como bege amarelado).
- Título do topo com teto de 112 px (era 152 px).
- Páginas próprias de produto e serviço ficam para depois do aceite (o relatório diz "avaliar", sem ampliar o escopo).
- Repositório segue público (não mudei a visibilidade sem autorização). O `PLANO.md` traz notas internas da reunião: decidir se fica público.
- Sem back-end: o formulário abre WhatsApp/e-mail e diz isso com clareza.

## Redesign institucional (22/12/2026)

- **Logos de clientes** (Atacadão, Bayer, BASF, Boehringer, Cacau Show, Corteva, Cosan, Eurofarma, Magalu, Natura, Syngenta, Valeo): vieram do site antigo da Fort. Confirmar com a Fort que a exibição está autorizada; sem o aceite, remover a faixa de clientes.
- **Seção "Como funciona"** (4 passos): é um processo genérico de compra. A Fort precisa confirmar ou corrigir os passos.
- **FAQ** (6 perguntas): respostas redigidas a partir do site antigo; a Fort revisa, principalmente exportação (ISPM-15) e locação.
- **Foto de ambiente e vídeo institucional** (Visualy): ainda ausentes. O hero usa a foto aérea da matriz; o vídeo entra sozinho quando existir `assets/video/institucional-loop.*`.
- **Marcos da história**: 2011 (linha automática) e 2016 (Itatinga) vêm do site antigo; ano de fundação segue sem confirmação e não aparece.

## Vídeo, assinatura e favicon (22/12/2026)

- **Vídeo do topo:** loop de 16,8 s montado a partir do vídeo institucional usado no site v0 (uso autorizado pelo dono da Fort). Só trechos sem texto gravado: o original traz "100% madeira de origem reflorestada", "mais de 25 anos" e os selos PBR/ABRAS/ISO 9001, que seguem sem confirmação. Origem e cortes em `assets/video/LEIA-ME.txt`. O vídeo completo com áudio (Visualy) continua pendente.
- **"Mais de 25 anos"** aparece gravado no vídeo institucional e bate com a fundação em 1998 que o LinkedIn informa. Confirmar com a Fort antes de usar no site.
- **Fotos reais** vindas do site v0: pilha de paletes carimbados (Sustentabilidade) e linha automática laranja (Tecnologia).
- **Não aplicado do site v0** (não confirmado ou aparentemente inventado): "30+ anos", linha do tempo 1994–2024, "500 mil paletes/ano", fichas técnicas com medidas e cargas, "100%"/"0 resíduos", CNC/rastreabilidade, endereço "Av." com o nome completo do distrito. As fichas técnicas do v0 servem só como lista do que pedir à Fort.
- **Assinatura OCTO** no rodapé, no padrão de octo.net.br; **favicon** com o símbolo da Fort (SVG, ICO, ícone do iPhone e manifest).
