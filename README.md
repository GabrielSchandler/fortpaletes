# Site Fort Paletes

Landing page única + blog técnico para a **Fort Paletes** (fabricante de paletes de madeira, Itararé-SP).
Cliente atendido via OCTO Tecnologia (Alex Ribas). Criado em 21/12/2026; rodada de melhorias em 22/12/2026.

**Status: prévia para homologação.** Não é a versão definitiva: o conteúdo ainda depende de confirmações da Fort
(`PENDENCIAS.md`). Todas as páginas saem com `noindex` e o `robots.txt` bloqueia a indexação. Nada vai para o domínio
oficial sem o aceite formal.

Documentos:
- `PENDENCIAS.md`: o que falta receber/confirmar da Fort, com o estado de cada item. **Comece por aqui.**
- `docs/QA.md`: o que foi testado e os números reais (Lighthouse, axe, filtro, formulário).
- `PLANO.md`: planejamento original, divergências e lista do que pedir. `PROMPTS-IMAGENS.md`: 18 prompts de imagem.

## Ver o site
Duplo clique em `abrir-previa.bat` (servidor local na porta 4310). Abrir o `index.html` direto não carrega a fonte.

## Estrutura
- `index.html`, `assets/css/site.css`, `assets/js/site.js`, `assets/js/filtro.js`: a landing (HTML/CSS/JS puro, sem framework).
- `conteudo/dados.mjs`: **fonte única** dos 10 modelos (entradas, reversível, uso), serviços e contatos.
  Dado técnico ainda não confirmado fica como `'?'`: o seletor nunca o conta como compatível.
- `conteudo/artigos.mjs`: textos do blog e da política de privacidade.
- `scripts/montar.mjs`: gera, a partir dos dois arquivos acima, os cards, os serviços e as opções do formulário (dentro do `index.html`,
  entre os marcadores `<!--@...-->`), o blog, a privacidade, a página 404, o `sitemap.xml` e o `robots.txt`.
- `scripts/validar.mjs`: validações automáticas (regra do seletor em 45 combinações, cards x dados, links, âncoras,
  imagens, WhatsApp/telefone/e-mail, textos proibidos, coerência de noindex/robots/sitemap).
- `vercel.json`: redirecionamentos das URLs antigas do WordPress, cache e cabeçalhos de segurança.
- Direção de arte "capítulos de cor": Bricolage Grotesque hospedada em `assets/fonts/`, verde `#31A457` e grafite do logo.

## Fluxo de trabalho
```
node scripts/montar.mjs     # depois de editar conteudo/dados.mjs, artigos.mjs ou ao salvar fotos/vídeo
node scripts/validar.mjs    # precisa terminar em "Tudo certo."
```
Para mudar modelo, serviço ou contato, edite `conteudo/dados.mjs`. Não edite os trechos entre `<!--@...-->` no `index.html`: o montador reescreve.

## Onde entram os arquivos que faltam (o site funciona sem eles)
Depois de salvar, rode `node scripts/montar.mjs`: a foto ou o vídeo só entra na página quando o arquivo existe.
| Arquivo | Onde | Efeito |
|---|---|---|
| `institucional-loop.mp4` e `.webm` (10–20 s, sem áudio) | `assets/video/` | toca sobre a foto aérea no topo, com botão de pausar |
| `institucional.mp4` (completo, com áudio) | `assets/video/` | aparece "Assistir ao vídeo completo" |
| `servico-fabricacao.jpg`, `servico-jit.jpg`, `patio-paletes.jpg`, `reforma-paletes.jpg` (16:9) | `assets/img/ambiente/` | foto no topo de cada cartão de Serviços |
Converter para JPG/WebP leve antes de subir. Prompts em `PROMPTS-IMAGENS.md`.

## O que mudou na rodada de 22/12 (relatório de diretrizes)
- **Seletor corrigido:** três estados (confirmado, a validar, fora). Com 4 entradas, o site declarava 6 modelos compatíveis; agora são
  3 confirmados e 3 "a validar com a engenharia", em grupo separado.
- **Topo:** título de 152 px para 112 px, descrição imediata do negócio, dois botões (orçar / conhecer produtos), pausa do vídeo,
  números validados e clientes perto do topo.
- **Catálogo** em 4 colunas, mais compacto, com "Ficha técnica" e "Ainda não sei o modelo".
- **Serviços** com texto comercial e botão próprio (antes eram só letreiros).
- **Formulário** com e-mail e observações, validação de telefone brasileiro e de quantidade, e aviso de que o envio termina no aplicativo.
- **Métricas:** `formulario_enviado` virou `orcamento_iniciado` (intenção, não lead recebido), sem nome, telefone ou e-mail no dataLayer.
- **Afirmações sem aprovação removidas** do texto público ("30+ anos", "100%", "sem químicos", "homologados pela ABRAS", FSC): voltam quando a Fort confirmar.
- Página 404, favicon, e `noindex`/`robots.txt` controlados por uma chave só.

## Para publicar (só após o aceite da gerência da Fort)
1. Fechar os itens P0 de `PENDENCIAS.md`.
2. `FORT_PUBLICAR=1 node scripts/montar.mjs` (remove o `noindex` de todas as páginas e libera o `robots.txt`) e depois `node scripts/validar.mjs`.
3. Confirmar quem controla o DNS de `fortpaletes.com.br` e o domínio no `canonical`/`sitemap`.
4. Ligar o GA4 só depois de a política de privacidade ser aprovada e de haver consentimento. Os eventos já saem no `window.dataLayer`:
   `contato_clique` (com seção, produto ou serviço), `modelo_selecionado`, `filtro_aplicado`, `orcamento_iniciado`.
5. Publicar na Vercel (sem build) e cadastrar o site no Search Console. Testar os redirecionamentos antigos em produção.
