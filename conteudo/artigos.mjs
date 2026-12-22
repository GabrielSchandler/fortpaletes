// Conteúdo do blog e da política de privacidade. Edite aqui e rode `node scripts/montar.mjs`.
// RASCUNHO: toda norma, medida e afirmação técnica abaixo deve ser conferida na fonte oficial e aprovada pela Fort antes de publicar.

import { CONTATO } from './dados.mjs';
export const WA = `https://wa.me/${CONTATO.wa}?text=`;

export const artigos = [
  {
    slug: 'palete-pbr',
    titulo: 'Palete PBR: o que é e quando usar',
    resumo: 'O padrão dos supermercados brasileiros e o que muda em relação aos outros modelos.',
    descricao: 'O que é o palete PBR, quem definiu o padrão, para que serve na cadeia de abastecimento do varejo e como escolher entre o PBR I e o PBR II.',
    data: '2026-12-21',
    leitura: '4 min',
    imagem: 'produtos/pbr1.webp',
    tom: 't1',
    cta: { texto: 'Precisa de paletes PBR? Peça um orçamento ao comercial da Fort.', msg: 'Olá! Li o artigo sobre palete PBR e quero um orçamento.' },
    corpo: `
<h2>O que é o PBR</h2>
<p>PBR é a sigla de Palete Brasileiro de Referência. É o palete padronizado pela ABRAS, a Associação Brasileira de Supermercados, em parceria com o IPT, para a cadeia de abastecimento do varejo. A Fort fabrica o PBR I e o PBR II, ambos homologados pela ABRAS.</p>
<h2>Por que um padrão ajuda</h2>
<p>Quando indústria, centro de distribuição e loja usam o mesmo palete, a carga passa de um elo ao outro sem trocar de base. Isso reduz o retrabalho de transferência, deixa o empilhamento previsível e facilita o aproveitamento de caminhões, docas e estruturas de armazenagem.</p>
<h2>Quando faz sentido escolher o PBR</h2>
<ul>
  <li>Você fornece para redes de supermercados ou atacados que exigem o padrão.</li>
  <li>Sua operação troca ou devolve paletes com clientes e precisa que todos sejam compatíveis.</li>
  <li>Você quer um modelo de referência no mercado, com ampla aceitação entre transportadores e operadores logísticos.</li>
</ul>
<h2>O que conferir antes de comprar</h2>
<ol>
  <li>A exigência do seu cliente: peça a especificação do palete por escrito.</li>
  <li>A ficha técnica do modelo: medidas, capacidade de carga e madeira.</li>
  <li>A origem da madeira: a Fort usa pinus de reflorestamento com certificação FSC.</li>
  <li>O tipo de equipamento que vai movimentar o palete: empilhadeira, paleteira ou porta-paletes.</li>
</ol>
<p>Não sabe se o seu caso pede PBR I, PBR II ou outro modelo? Use o <a href="../../#modelos">seletor de modelos</a> ou fale com o comercial.</p>`,
  },
  {
    slug: 'palete-longarina-ou-bloco',
    titulo: 'Palete de longarina ou de bloco: como escolher',
    resumo: 'Duas entradas ou quatro, apoio contínuo ou separado: o que importa na sua operação.',
    descricao: 'Entenda a diferença entre paletes de longarina e de bloco, quantas entradas cada um oferece para o garfo e como escolher conforme a carga e o equipamento.',
    data: '2026-12-21',
    leitura: '4 min',
    imagem: 'produtos/fort40.webp',
    tom: 't2',
    cta: { texto: 'Em dúvida entre dois modelos? O comercial da Fort ajuda a escolher.', msg: 'Olá! Li o artigo sobre palete de longarina ou bloco e preciso de ajuda para escolher.' },
    corpo: `
<h2>A diferença está embaixo</h2>
<p>Vire o palete e olhe o que sustenta as tábuas da face superior. Se são vigas compridas, é um palete de <strong>longarina</strong>. Se são tacos de madeira separados, é um palete de <strong>bloco</strong> (também chamado de tambor). Essa escolha define por onde o garfo da empilhadeira ou da paleteira consegue entrar.</p>
<h2>Longarina</h2>
<ul>
  <li>Apoio contínuo, em vigas ao longo do palete.</li>
  <li>Em geral, o garfo entra por dois lados (existem longarinas com recorte que permitem mais acessos).</li>
  <li>Construção mais simples, comum em paletes de uso único e de uso geral.</li>
</ul>
<h2>Bloco</h2>
<ul>
  <li>Apoios separados, com espaço livre entre eles.</li>
  <li>Em geral, o garfo entra pelos quatro lados, o que dá liberdade de manobra em docas e corredores estreitos.</li>
  <li>É a base de modelos padronizados, como a Europalete e o PBR.</li>
</ul>
<h2>Como escolher</h2>
<p>Responda a estas perguntas, nesta ordem:</p>
<ol>
  <li>Você precisa mover o palete por todos os lados, ou ele sempre entra pelo mesmo lado?</li>
  <li>Qual é o peso da carga e como ela se distribui sobre as tábuas?</li>
  <li>O palete vai para porta-paletes, para o piso ou para o caminhão?</li>
  <li>Os dois lados serão usados? Então procure um modelo reversível.</li>
  <li>Algum cliente exige um padrão específico, como PBR ou EUR?</li>
</ol>
<p>Na linha Fort há modelos de duas entradas (Fort 10, 20, 20 Fechado e 40) e de quatro entradas (Fort 30 e 50), com opções reversíveis e não reversíveis. A escolha final depende da carga e do equipamento: o <a href="../../#modelos">seletor de modelos</a> do site faz o primeiro filtro, e o comercial confirma o resto.</p>`,
  },
  {
    slug: 'ispm-15-paletes-exportacao',
    titulo: 'ISPM-15: paletes de madeira na exportação',
    resumo: 'A norma que exige tratamento e marcação na madeira de embalagem usada em comércio internacional.',
    descricao: 'O que é a ISPM-15, o que ela exige do palete de madeira usado na exportação, como é a marcação e o que conferir com o fornecedor antes de embarcar.',
    data: '2026-12-21',
    leitura: '5 min',
    imagem: 'produtos/europalete.webp',
    tom: 't3',
    cta: { texto: 'Vai exportar? Fale com o comercial da Fort sobre o palete certo para o seu embarque.', msg: 'Olá! Li o artigo sobre ISPM-15 e quero falar sobre paletes para exportação.' },
    corpo: `
<h2>O que é a ISPM-15</h2>
<p>A ISPM-15 é uma norma internacional da Convenção Internacional de Proteção Fitossanitária (CIPV, ligada à FAO). Ela trata da madeira usada como embalagem e suporte de carga no comércio entre países, como paletes, caixas, engradados e cunhas. O objetivo é impedir que pragas viajem dentro da madeira de um país para outro.</p>
<h2>O que ela exige</h2>
<ul>
  <li><strong>Madeira descascada.</strong> A casca é removida antes do tratamento.</li>
  <li><strong>Tratamento aprovado.</strong> O mais comum é o tratamento térmico (HT), que exige temperatura mínima de 56 °C no centro da madeira por pelo menos 30 minutos contínuos. Também existe a fumigação com brometo de metila (MB).</li>
  <li><strong>Marcação legível.</strong> O palete leva o símbolo da CIPV, o código do país (BR, no Brasil), o código de quem realizou o tratamento e a sigla do tratamento (HT ou MB).</li>
</ul>
<h2>O que não entra</h2>
<p>Madeira processada, como compensado, MDF e OSB, em geral não está sujeita à norma, porque o próprio processo de fabricação já elimina o risco. Mesmo assim, o país importador pode ter regras próprias.</p>
<h2>Quem fiscaliza</h2>
<p>Cada país tem um órgão oficial de proteção fitossanitária. No Brasil, é o Ministério da Agricultura e Pecuária (MAPA), que credencia as empresas autorizadas a tratar e marcar a madeira.</p>
<h2>O que conferir antes de embarcar</h2>
<ol>
  <li>Se o país de destino exige a ISPM-15 e se tem alguma regra adicional.</li>
  <li>Se o fornecedor é credenciado e se a marcação está legível em todos os paletes.</li>
  <li>Se houve reforma ou troca de peças: paletes reparados exigem atenção especial. Confirme as regras com o fornecedor.</li>
  <li>Se o padrão do palete atende ao seu cliente no exterior, como a Europalete (EUR).</li>
</ol>
<p>Antes de fechar um embarque, vale falar com o comercial para saber quais modelos e tratamentos atendem ao seu caso. Veja a <a href="../../#modelos">linha completa de modelos</a>.</p>`,
  },
];

export const privacidade = {
  titulo: 'Política de privacidade',
  descricao: 'Como o site da Fort Paletes trata os dados que você informa ao pedir um orçamento.',
  corpo: `
<p>Esta política explica quais dados o site da Fort Paletes recebe, para que servem e quais são os seus direitos, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</p>
<h2>Quem é o responsável</h2>
<p>Fort Indústria e Comércio de Embalagens Ltda, com sede na Rua Vitorino Monteiro, 150, Distrito Industrial, Itararé-SP. Contato sobre dados pessoais: <a href="mailto:contato@fortpaletes.com.br">contato@fortpaletes.com.br</a>.</p>
<h2>Quais dados o site coleta</h2>
<ul>
  <li><strong>Formulário de orçamento:</strong> nome, empresa, telefone, modelo de interesse, quantidade mensal e cidade de entrega. O site não guarda essas informações: ao enviar, elas formam uma mensagem que abre o seu WhatsApp ou o seu programa de e-mail, e a conversa passa a existir entre você e a Fort.</li>
  <li><strong>Contato direto:</strong> quando você chama a Fort pelo WhatsApp, telefone ou e-mail, os dados que você informar são usados para responder ao seu pedido.</li>
  <li><strong>Medição de acessos:</strong> se a Fort ativar uma ferramenta de estatística do site, ela registrará quais botões foram clicados e de qual seção, sem identificar você pelo nome. Esta política será atualizada antes disso.</li>
</ul>
<h2>Para que usamos</h2>
<p>Responder pedidos de orçamento, enviar propostas e acompanhar o atendimento comercial. Não vendemos nem cedemos seus dados a terceiros para fins de publicidade.</p>
<h2>Seus direitos</h2>
<p>Você pode pedir a confirmação de que tratamos seus dados, o acesso, a correção e a eliminação deles, entre outros direitos previstos no art. 18 da LGPD. Escreva para <a href="mailto:contato@fortpaletes.com.br">contato@fortpaletes.com.br</a>.</p>
<h2>Atualizações</h2>
<p>Esta política pode mudar. A data da última revisão aparece no fim desta página.</p>
<p><em>Última revisão: dezembro de 2026.</em></p>`,
};
