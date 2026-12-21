# Site Fort Paletes

Landing page única + blog técnico para a **Fort Paletes** (fabricante de paletes de madeira, Itararé-SP).
Cliente atendido via OCTO Tecnologia (Alex Ribas). Criado em 21/12/2026. **Prévia: não publicada, sem Git.**

Contexto: `PLANO.md` (planejamento, divergências e lista do que pedir à Fort) e `PROMPTS-IMAGENS.md` (18 prompts de imagem).

## Ver o site
Duplo clique em `abrir-previa.bat` (sobe um servidor local na porta 4310). Abrir o `index.html` direto não carrega a fonte.

## Estrutura
- `index.html`, `assets/css/site.css`, `assets/js/site.js`: a landing (HTML/CSS/JS puro, sem build).
- `conteudo/artigos.mjs`: textos do blog e da política de privacidade. Depois de editar: `node scripts/montar.mjs`
  (gera `blog/`, `politica-de-privacidade/` e `sitemap.xml`).
- `vercel.json`: redireciona as URLs antigas do WordPress (`/empresa`, `/produtos`, `/sustentabilidade`, `/tecnologia`, `/contato`) para as âncoras novas.
- Direção de arte: "capítulos de cor" (skill design-taste-frontend), Bricolage Grotesque hospedada em `assets/fonts/`, verde `#31A457` e grafite `#333333` tirados do logo.

## Onde entram os arquivos que faltam (o site funciona sem eles)
| Arquivo | Onde | Efeito |
|---|---|---|
| `institucional-loop.mp4` / `.webm` (10–20 s, sem áudio) | `assets/video/` | passa a tocar sobre a foto aérea no topo |
| `institucional.mp4` (completo, com áudio) | `assets/video/` | aparece o botão "Assistir ao vídeo completo" |
| `patio-paletes.jpg`, `reforma-paletes.jpg` | `assets/img/ambiente/` | aparecem sozinhas em Serviços |
| `floresta-pinus.jpg`, `biomassa-cavaco.jpg` | `assets/img/ambiente/` | aparecem sozinhas em Sustentabilidade |
Prompts de todas em `PROMPTS-IMAGENS.md`. Converter para WebP/JPG leve antes de subir.

## Provisório, a trocar antes de publicar
- **Linha do tempo:** marco "Início" sem ano; faltam fundação e demais datas. Vídeos da Visualy podem entrar nos marcos.
- **ISO 9001:2015:** hoje só texto. Falta o selo oficial (Catarina) e a posição final. FSC: só texto; o logotipo exige código de licença.
- **"30+ anos":** o site antigo diz "mais de 30" e, na página de tecnologia, "20". Confirmar.
- **Clientes:** nomes em texto; trocar pelos logos oficiais (e confirmar autorização).
- **Itatinga:** sem endereço e telefone. **CNPJ** não está no rodapé.
- **Fichas:** PBR I/II e bobina sem entradas/face confirmadas (por isso o filtro as mantém visíveis); sem medidas e carga em nenhum modelo.
- **Foto da Europalete** traz a marca EPAL: tratar/remover (prompt A1). Fotos dos modelos têm só 450 px: trocar pelas tratadas (A1/A2).
- **Foto aérea da matriz** tem o logo gravado no canto: o recorte do site esconde, mas o arquivo precisa da versão sem logo (A4). Ela também é a imagem de compartilhamento.
- **Artigos e política de privacidade são rascunhos** (aviso visível na página). Conferir normas e medidas na fonte (ABRAS/IPT, ISPM-15/CIPV, MAPA) e aprovar com a Fort. Política revisada por quem responde pela LGPD.
- Se a Fort **não** faz tratamento HT/ISPM-15, ajustar a pauta e a chamada do artigo 3.

## Para publicar
1. Remover `<meta name="robots" content="noindex, nofollow">` do `index.html` e do gabarito em `scripts/montar.mjs` (e rodar o montador).
2. Confirmar quem controla o DNS de `fortpaletes.com.br` e o domínio no `canonical`/`sitemap`.
3. Ligar o GA4: os cliques de WhatsApp/telefone/e-mail e o envio do formulário já vão para `window.dataLayer` (evento `contato_clique`, com a seção de origem). Atualizar a política de privacidade junto.
4. Publicar a pasta na Vercel (sem build). Só após o aceite da gerência da Fort.
