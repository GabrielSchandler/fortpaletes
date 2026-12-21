# Prompts de imagem — site Fort Paletes

O plano do site está em `PLANO.md`. Este arquivo diz **quais imagens faltam**, **quais não podem ser geradas** e
traz os prompts prontos para colar (ChatGPT ou Gemini).

Salve cada imagem com o **nome exato** indicado, na pasta indicada. O site vai ser montado já esperando esses nomes.

---

## Regra de honestidade (vale para tudo)

- **Paletes da Fort, fábrica, linha automática, equipe e história são sempre fotos reais.** A IA só **trata**
  essas fotos (parte A): endireita, limpa o fundo, tira logo de terceiros. Nunca inventa um palete da Fort.
- Imagens **geradas** (partes B e C) são só **ambiente**: floresta, centro de distribuição, porto. No site elas
  nunca aparecem com legenda do tipo "nossa fábrica" ou "nossa equipe".
- Selos (ISO, FSC), logos de clientes e a imagem de compartilhamento do site **não são gerados** (parte D).

## Estilo comum (já está dentro de cada prompt)

Fotografia comercial realista, luz natural, cores fiéis à madeira de pinus (amarelo-claro quente), verdes
profundos e cinza grafite; sem texto, sem logotipo, sem marca d'água, sem pessoas olhando para a câmera.
Combina com a paleta do site: verde `#31A457`, grafite `#262626`, papel `#F4F1EA`, pinus `#E6CFA4`.

---

## A. Tratamento das fotos reais (banco da LW e fotos da Fort)

Use no **ChatGPT**, enviando a foto junto com o prompt. Uma foto por vez.

### A1. Foto de produto padronizada — vista diagonal
Pasta: `assets/img/produtos/` · Nome: `<modelo>-diagonal.png` (ex.: `fort30-diagonal.png`) · 2000×1500, fundo transparente

```
Use a foto enviada deste palete de madeira como referência exata. Gere uma foto de produto de estúdio do MESMO
palete, preservando rigorosamente a estrutura original: mesma quantidade de tábuas na face superior e inferior,
mesmo espaçamento entre tábuas, mesma quantidade e posição de blocos (tambores) ou longarinas, mesmas aberturas
para o garfo da empilhadeira, mesmas proporções, mesma cor e mesmos veios da madeira de pinus. Não acrescente nem
remova nenhuma peça.

Correções:
- Endireite a perspectiva: câmera a cerca de 30 graus acima do plano do palete, palete girado 35 graus para a
  esquerda, de modo que se vejam a face superior e uma lateral com as entradas do garfo.
- Remova qualquer logotipo, carimbo, etiqueta, texto ou marca que esteja na madeira ou no fundo.
- Remova o fundo e entregue em PNG com fundo transparente, com o palete inteiro dentro do quadro e margem
  igual dos quatro lados.
- Luz de estúdio suave e difusa vinda do alto à esquerda, sem reflexos estourados, realçando a textura natural
  do pinus.

Formato horizontal 4:3, alta resolução, aparência de foto real de catálogo industrial. Sem texto.
```

### A2. Foto de produto padronizada — vista frontal (mostra as entradas)
Pasta: `assets/img/produtos/` · Nome: `<modelo>-frente.png` · 2000×1000, fundo transparente

```
Use a foto enviada deste palete de madeira como referência exata e preserve rigorosamente a estrutura (mesmas
tábuas, blocos ou longarinas, mesmas aberturas, mesmas proporções e mesma madeira de pinus). Gere uma vista
FRONTAL, com a câmera na altura do meio do palete e perpendicular à face, mostrando com clareza as aberturas por
onde entra o garfo da empilhadeira. Sem distorção de perspectiva, linhas horizontais retas.

Remova qualquer logotipo, carimbo, etiqueta ou texto. Fundo transparente (PNG). Luz de estúdio difusa e
uniforme. Formato 2:1, alta resolução, aparência de foto real de catálogo técnico. Sem texto.
```

> A vista frontal é o que deixa o comprador ver "2 ou 4 entradas" e "longarina ou bloco" — o problema apontado
> na reunião. Se só der para fazer uma vista por modelo, priorize esta.

### A3. Foto de ambiente da Fort sem logo de terceiros
Pasta: `assets/img/fort/` · Nome: descritivo (ex.: `patio-itarare.jpg`) · tamanho original ou 2400 px de largura

```
Use a foto enviada e mantenha tudo exatamente como está: construções, máquinas, pessoas, pilhas de paletes,
céu, cores e enquadramento. Faça somente estas correções:
- Remova os logotipos, marcas d'água e textos de terceiros que aparecem na imagem, reconstruindo o fundo de
  forma natural no lugar deles.
- Corrija a inclinação do horizonte e as linhas verticais das construções.
- Ajuste leve de exposição e contraste, sem mudar a cor real da madeira e do céu.
Não acrescente nenhum elemento novo. Resultado fotográfico, sem aparência de ilustração.
```

### A4. Foto aérea da matriz sem o logo gravado
Arquivo de partida: `assets/img/matriz.jpg` · Nome: `assets/img/fort/matriz-aerea.jpg` · 2400×1350

```
Use a foto aérea enviada. Remova completamente o logotipo verde e branco "FORT. PALETES — A base forte da
distribuição" que está no canto inferior direito, reconstruindo no lugar a mata e o terreno de forma natural e
contínua com o restante da imagem. Não altere nenhum galpão, telhado, pátio, estrada ou pilha de paletes.
Amplie para 2400×1350 mantendo a nitidez, sem inventar detalhes nos telhados. Resultado fotográfico.
```

> Melhor ainda: pedir à Visualy o frame original do drone, sem o logo. Use este prompt só se não vier.

---

## B. Imagens de ambiente (geradas)

Pasta: `assets/img/ambiente/`. Todas em JPG.

### B1. Floresta de pinus reflorestado — `floresta-pinus.jpg` (2400×1350)
Seção: Sustentabilidade.

```
Fotografia realista de uma floresta plantada de pinus no interior do estado de São Paulo, vista de dentro do
talhão, com as árvores alinhadas em fileiras regulares que criam linhas de perspectiva em direção ao fundo.
Troncos retos e altos, copas fechadas no alto, chão coberto de acículas secas cor de ferrugem. Luz do começo da
manhã entrando de lado entre os troncos, com leve névoa no ar e feixes de luz suaves. Paleta de verdes profundos,
marrom-avermelhado dos troncos e dourado da luz. Sem pessoas, sem máquinas, sem placas, sem texto, sem logotipo.
Lente 35 mm, profundidade de campo média, alta resolução, estilo fotografia documental premium, formato 16:9.
Deixar o terço esquerdo da imagem com menos detalhes para receber texto.
```

### B2. Textura de pinus serrado — `textura-pinus.jpg` (2400×1600)
Seção: fundo da área de modelos e da linha do tempo.

```
Fotografia macro, vista de cima e perfeitamente paralela, de tábuas de madeira de pinus recém-serrada e
aplainada, dispostas lado a lado sem espaço entre elas. Veios finos e retos, alguns nós pequenos e escuros, tom
amarelo-claro quente e natural, sem verniz, sem tinta. Luz rasante e suave vinda da esquerda revelando a textura
das fibras. Sem carimbos, sem texto, sem logotipo, sem objetos. Nitidez de ponta a ponta, formato 3:2, alta
resolução.
```

### B3. Centro de distribuição — `centro-distribuicao.jpg` (2400×1350)
Seção: Modelos (uso "padrão supermercado") e capa de artigo.

```
Fotografia realista do corredor de um grande centro de distribuição no Brasil, com estruturas porta-paletes
metálicas altas dos dois lados, carregadas com paletes de madeira natural de pinus sustentando caixas de papelão
lisas envolvidas em filme stretch transparente. Piso de concreto claro com faixas de segurança amarelas pintadas.
Ao fundo, desfocada, uma empilhadeira elétrica parada. Iluminação industrial branca e uniforme vinda do teto,
com perspectiva central em direção ao fundo do corredor. Caixas sem nenhuma marca ou texto impresso, sem
logotipos, sem placas legíveis, sem pessoas. Lente 24 mm, alta resolução, estilo fotografia corporativa premium,
formato 16:9.
```

### B4. Exportação em contêiner — `exportacao-conteiner.jpg` (2400×1350)
Seção: Modelos (uso "exportação") e capa do artigo de ISPM-15.

```
Fotografia realista de um contêiner marítimo de 40 pés com as portas abertas, estacionado em um terminal
portuário, visto de trás em ângulo de três quartos. Dentro do contêiner, carga organizada sobre paletes de
madeira natural de pinus, com caixas lisas envolvidas em filme stretch. Fim de tarde, luz dourada lateral, céu
limpo, guindastes portuários desfocados ao fundo. Contêiner em cor neutra (cinza ou verde-escuro) sem nenhuma
marca, número ou texto. Sem pessoas, sem logotipos, sem carimbos visíveis na madeira. Lente 35 mm, alta
resolução, estilo fotografia comercial premium, formato 16:9.
```

### B5. Bobina de aço — `bobina-aco.jpg` (2400×1350)
Seção: Modelos (uso "bobina de aço").

```
Fotografia industrial realista de uma bobina de aço laminado a frio, prateada e brilhante, apoiada deitada sobre
um berço de madeira de pinus natural dentro de um galpão siderúrgico. Ponte rolante amarela desfocada no alto ao
fundo, piso de concreto, luz natural entrando por janelas altas criando contraste suave. O berço de madeira deve
parecer robusto, com travessas largas, sem pintura. Sem pessoas, sem texto, sem logotipos, sem etiquetas
legíveis. Lente 50 mm, profundidade de campo média com a bobina em foco, alta resolução, formato 16:9.
```

### B6. Pátio de paletes para locação — `patio-paletes.jpg` (2400×1350)
Seção: Serviços (locação).

```
Fotografia realista de um pátio industrial a céu aberto com dezenas de pilhas altas e organizadas de paletes de
madeira natural de pinus, todos iguais, alinhados em fileiras, formando um padrão repetitivo. Fim de manhã, céu
azul claro com poucas nuvens, sombras curtas e nítidas. Ao fundo, desfocado, um galpão de estrutura metálica cinza
claro. Sem pessoas, sem veículos em primeiro plano, sem placas, sem texto, sem logotipos. Câmera em altura de
olho, lente 35 mm, alta resolução, estilo fotografia corporativa premium, formato 16:9.
```

### B7. Reforma de paletes — `reforma-paletes.jpg` (2000×1500)
Seção: Serviços (reforma).

```
Fotografia realista em close das mãos de um trabalhador usando luvas de segurança de couro e camisa de manga
longa cinza, substituindo uma tábua de um palete de madeira de pinus apoiado em uma bancada de trabalho
industrial. Uma pregadeira pneumática na mão direita, tábua nova clara contrastando com as tábuas mais escuras e
usadas do palete. Rosto fora do enquadramento. Luz lateral de galpão, fundo desfocado com pilhas de paletes.
Sem texto, sem logotipos, sem marcas nas ferramentas. Lente 50 mm, profundidade de campo rasa, alta resolução,
formato 4:3.
```

### B8. Biomassa — `biomassa-cavaco.jpg` (2000×1500)
Seção: Sustentabilidade (resíduo vira energia).

```
Fotografia realista em close de um monte de cavaco e serragem de madeira de pinus, com lascas de tamanhos
variados em tons de amarelo-claro e bege, dentro de um galpão industrial. Luz quente lateral realçando a textura
das lascas, fundo escuro e desfocado. Sem pessoas, sem máquinas em destaque, sem texto, sem logotipos. Lente
macro, profundidade de campo rasa, alta resolução, formato 4:3.
```

---

## C. Capas do blog (geradas)

Pasta: `assets/img/blog/` · 1600×900, JPG. Sem texto na imagem: o título fica no site.

### C1. `capa-palete-pbr.jpg` — artigo "Palete PBR: medidas, padrão ABRAS e quando usar"

```
Fotografia realista de uma pilha de paletes de madeira natural de pinus de tamanho padrão brasileiro, quadrados
e robustos, com blocos de madeira entre as tábuas, empilhados em um galpão industrial limpo. Câmera baixa, em
ângulo de três quartos, mostrando a lateral com as aberturas para o garfo da empilhadeira. Luz natural suave
vinda de um portão aberto à esquerda, fundo em cinza grafite desfocado. Sem tinta nas peças, sem carimbos, sem
texto, sem logotipos, sem pessoas. Lente 35 mm, alta resolução, formato 16:9.
```

### C2. `capa-longarina-bloco.jpg` — artigo "Palete de longarina ou de bloco"

```
Fotografia realista de detalhe de canto de dois paletes de madeira de pinus lado a lado sobre piso de concreto
claro: à esquerda, um palete apoiado em longarinas (vigas de madeira contínuas por baixo das tábuas); à direita,
um palete apoiado em blocos (tacos de madeira separados). Câmera baixa, quase na altura do chão, com foco nas
estruturas de apoio. Luz lateral suave, fundo grafite desfocado. Sem texto, sem carimbos, sem logotipos, sem
pessoas. Lente 50 mm, alta resolução, formato 16:9.
```

> Confira com atenção: a IA costuma errar a estrutura de paletes. Se a capa sair com peças impossíveis
> (tábua flutuando, bloco no lugar errado), descarte — o desenho técnico do site explica a diferença.

### C3. `capa-ispm15.jpg` — artigo "ISPM-15 e tratamento fitossanitário"

```
Fotografia realista de paletes de madeira de pinus empilhados ao lado de uma câmara industrial de tratamento
térmico com porta metálica de aço inox entreaberta, em um galpão limpo. Leve vapor saindo pela porta, luz fria
interna contrastando com a luz quente do galpão. Sem carimbos, sem símbolos, sem texto, sem logotipos, sem
pessoas. Lente 35 mm, alta resolução, formato 16:9.
```

> Só use se a Fort confirmar que faz tratamento térmico. Se não fizer, use a B4 (contêiner) como capa.

### C4. `capa-nr11.jpg` — artigo "NR-11: armazenagem e movimentação segura"

```
Fotografia realista de um operador de empilhadeira visto de costas, com capacete branco, colete refletivo e
botas de segurança, conduzindo uma empilhadeira que leva um palete de madeira carregado por um corredor de
armazém com faixas de segurança amarelas no piso e porta-paletes dos dois lados. Iluminação industrial uniforme,
sensação de ordem e segurança. Sem rosto visível, sem texto, sem logotipos, sem placas legíveis. Lente 35 mm,
alta resolução, formato 16:9.
```

---

## D. O que NÃO gerar por IA

| Imagem | De onde vem |
|---|---|
| Os 10 modelos da Fort | fotos reais (banco da LW ou fotos novas), tratadas pela parte A |
| Fábrica, linha automática, pátio, equipe | fotos reais da Fort e frames do vídeo da Visualy |
| Linha do tempo | fotos antigas da Fort e trechos do vídeo |
| Selo ISO 9001 | arquivo oficial do certificador (Catarina) |
| Selo FSC | arquivo oficial, com o código de licença |
| Logos dos clientes | site atual ou vetores oficiais |
| Imagem de compartilhamento (WhatsApp/LinkedIn) | montada em HTML com logo e foto real |
| Desenho longarina × bloco | desenhado em código no próprio site |

## Fotos que valem a pena pedir ou fazer de verdade

Se a Fort puder fotografar (até com celular bom, de dia, com fundo limpo):
1. Cada modelo em duas vistas: diagonal e frontal (as mesmas das partes A1 e A2).
2. A linha automática em funcionamento, de longe e em detalhe.
3. O pátio de Itararé e o galpão de Itatinga.
4. A carga sendo expedida (caminhão sendo carregado).
Fotos reais da operação valem mais que qualquer imagem gerada para quem compra de indústria.
