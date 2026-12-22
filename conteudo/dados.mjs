// Fonte canônica dos dados do site. Quem monta as páginas (scripts/montar.mjs) lê daqui:
// os 10 modelos, o seletor, as opções do formulário e os contatos. Edite aqui e rode `node scripts/montar.mjs`.
//
// Regra de conteúdo: dado técnico não confirmado fica como '?'. O seletor nunca o conta como compatível:
// o modelo aparece em um grupo à parte, "a validar", com consulta técnica.

export const CONTATO = {
  razao: 'Fort Indústria e Comércio de Embalagens Ltda',
  cnpj: null, // preencher quando a Fort confirmar; o rodapé só mostra se houver valor
  wa: '5515996191239',
  waExibe: '(15) 99619-1239',
  tel: '+551535324754',
  telExibe: '(15) 3532-4754',
  email: 'contato@fortpaletes.com.br',
  matriz: {
    nome: 'Itararé-SP · matriz',
    rua: 'Rua Vitorino Monteiro, 150',
    bairro: 'Distrito Industrial',
    cep: '18464-400',
    cidade: 'Itararé',
    uf: 'SP',
  },
};

export const wa = (mensagem) =>
  `https://wa.me/${CONTATO.wa}` + (mensagem ? `?text=${encodeURIComponent(mensagem)}` : '');

// entradas: '2' | '4' | '?'   rev (reversível): 'sim' | 'nao' | '?'   uso: 'geral' | 'pbr' | 'eur' | 'bobina'
export const MODELOS = [
  { id: 'fort10', nome: 'Fort 10', entradas: '2', rev: 'nao', uso: 'geral', img: 'fort10', w: 450, h: 300,
    fatos: 'Duas entradas, face simples, não reversível.',
    alt: 'Palete Fort 10 de madeira de pinus, duas entradas, face simples' },
  { id: 'fort20', nome: 'Fort 20', entradas: '2', rev: 'nao', uso: 'geral', img: 'fort20', w: 450, h: 300,
    fatos: 'Duas entradas, dupla face, reforçado, não reversível.',
    alt: 'Palete Fort 20 de madeira de pinus, duas entradas, dupla face reforçado' },
  { id: 'fort20-fechado', nome: 'Fort 20 Fechado', entradas: '2', rev: 'nao', uso: 'geral', img: 'fort20-fechado', w: 450, h: 300,
    fatos: 'Duas entradas, face superior totalmente fechada, dupla face, reforçado, não reversível.',
    alt: 'Palete Fort 20 Fechado, com a face superior totalmente fechada' },
  { id: 'fort30', nome: 'Fort 30', entradas: '4', rev: 'nao', uso: 'geral', img: 'fort30', w: 450, h: 300,
    fatos: 'Quatro entradas, dupla face, não reversível.',
    alt: 'Palete Fort 30 de madeira de pinus, quatro entradas, dupla face' },
  { id: 'fort40', nome: 'Fort 40', entradas: '2', rev: 'sim', uso: 'geral', img: 'fort40', w: 450, h: 300,
    fatos: 'Duas entradas, dupla face, reversível.',
    alt: 'Palete Fort 40 de madeira de pinus, duas entradas, dupla face reversível' },
  { id: 'fort50', nome: 'Fort 50', entradas: '4', rev: 'sim', uso: 'geral', img: 'fort50', w: 450, h: 300,
    fatos: 'Quatro entradas, dupla face, reversível.',
    alt: 'Palete Fort 50 de madeira de pinus, quatro entradas, dupla face reversível' },
  { id: 'pbr1', nome: 'PBR I', entradas: '?', rev: '?', uso: 'pbr', img: 'pbr1', w: 450, h: 300,
    fatos: 'Padrão ABRAS/IPT, o palete dos supermercados. Entradas e face: consulte a ficha técnica.',
    alt: 'Palete PBR I de madeira de pinus, com blocos de apoio' },
  { id: 'pbr2', nome: 'PBR II', entradas: '?', rev: '?', uso: 'pbr', img: 'pbr2', w: 450, h: 300,
    fatos: 'Padrão ABRAS/IPT, o palete dos supermercados. Entradas e face: consulte a ficha técnica.',
    alt: 'Palete PBR II de madeira de pinus' },
  { id: 'europalete', nome: 'Europalete', entradas: '4', rev: 'nao', uso: 'eur', img: 'europalete', w: 450, h: 243,
    fatos: 'Padrão EUR 800 × 1200 mm, quatro entradas, não reversível, madeira pinus.',
    alt: 'Europalete de madeira de pinus, padrão EUR 800 por 1200 milímetros' },
  { id: 'bobina', nome: 'Palete Bobina', entradas: '?', rev: '?', uso: 'bobina', img: 'bobina', w: 450, h: 300,
    fatos: 'Padrão para bobina de aço. Entradas e face: consulte a ficha técnica.',
    alt: 'Palete para bobina de aço, de madeira de pinus' },
];

// foto: arquivo opcional em assets/img/ambiente/. Só entra na página quando o arquivo existe (rode montar.mjs depois de salvar).
export const SERVICOS = [
  { id: 'fabricacao', nome: 'Fabricação', opcao: 'Fabricação na minha planta', botao: 'Falar sobre fabricação',
    desc: 'Produzimos os paletes na planta do cliente: menos estoque parado e entrega mais rápida.',
    msg: 'Olá! Vim pelo site e quero saber sobre fabricação de paletes na minha planta.',
    foto: 'servico-fabricacao.jpg', fotoAlt: 'Produção de paletes na fábrica da Fort' },
  { id: 'jit', nome: 'Just in time', opcao: 'Just in time', botao: 'Falar sobre just in time',
    desc: 'Produção conforme a demanda diária da sua operação, no conceito de estoque zero.',
    msg: 'Olá! Vim pelo site e quero saber sobre produção just in time.',
    foto: 'servico-jit.jpg', fotoAlt: 'Entrega de paletes conforme a demanda da operação' },
  { id: 'locacao', nome: 'Locação', opcao: 'Locação', botao: 'Falar sobre locação',
    desc: 'Aluguel de paletes para quem prefere não manter estoque próprio. As condições de contratação são combinadas com o comercial.',
    msg: 'Olá! Vim pelo site e quero saber sobre locação de paletes.',
    foto: 'patio-paletes.jpg', fotoAlt: 'Pátio com pilhas organizadas de paletes de pinus' },
  { id: 'reforma', nome: 'Reforma', opcao: 'Reforma', botao: 'Falar sobre reforma',
    desc: 'Retiramos, reformamos e devolvemos no prazo combinado, ou reformamos na sua planta, sem frete.',
    msg: 'Olá! Vim pelo site e quero saber sobre reforma de paletes.',
    foto: 'reforma-paletes.jpg', fotoAlt: 'Mãos com luvas trocando uma tábua de um palete em uma bancada' },
];

export const MSG_GERAL = 'Olá! Vim pelo site e quero um orçamento de paletes.';

// Logos publicados no site atual da Fort (fortpaletes.com.br). Autorização de uso a confirmar: ver PENDENCIAS.md.
export const CLIENTES = [
  { nome: 'Atacadão', arq: 'atacadao', w: 300, h: 84 },
  { nome: 'Bayer', arq: 'bayer', w: 300, h: 300 },
  { nome: 'BASF', arq: 'basf', w: 264, h: 96 },
  { nome: 'Boehringer Ingelheim', arq: 'boehringer', w: 296, h: 89 },
  { nome: 'Cacau Show', arq: 'cacau-show', w: 300, h: 257 },
  { nome: 'Corteva', arq: 'corteva', w: 300, h: 59 },
  { nome: 'Cosan', arq: 'cosan', w: 300, h: 92 },
  { nome: 'Eurofarma', arq: 'eurofarma', w: 300, h: 69 },
  { nome: 'Magalu', arq: 'magalu', w: 300, h: 86 },
  { nome: 'Natura', arq: 'natura', w: 300, h: 229 },
  { nome: 'Syngenta', arq: 'syngenta', w: 288, h: 87 },
  { nome: 'Valeo', arq: 'valeo', w: 278, h: 121 },
];
