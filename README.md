# Ton Site Teste

Landing page de oferta das maquininhas Ton, em versão estática pronta para publicar em qualquer hospedagem de sites estáticos.

## Estrutura

```
public/              Pasta de publicação: só ela vai ao ar.
  index.html         A página (o documento e a maior parte dos arquivos vão embutidos nele).
  favicon.ico        Ícone padrão do site.
  assets/            Imagens, vídeos e scripts que a página carrega de fora do index.html.
backups/             Versões anteriores do index.html (não vão ao ar).
original-capture/    Arquivos da captura original que a página não usa, inclusive os dos rastreadores desativados (não vão ao ar).
scripts/serve.js     Servidor local para visualizar a pasta public/.
.claude/launch.json  Configuração do servidor local no app do Claude.
```

## Ver o site no computador

Na pasta do projeto, com o Node.js instalado:

```powershell
node scripts/serve.js
```

Depois abra http://localhost:8080/. Para usar outra porta: `node scripts/serve.js 8081`.

Abrir o `public/index.html` direto pelo Explorador de Arquivos também funciona, mas o aviso de cookies volta a cada visita, porque o navegador não guarda cookies de arquivos locais.

## Publicar (deploy)

Publique **apenas a pasta `public/`**, como site estático. Não há etapa de build.

- **Netlify**: arraste a pasta `public` para https://app.netlify.com/drop ou, num deploy pelo Git, use `public` como *Publish directory*.
- **Vercel**: importe o repositório com *Framework Preset* "Other" e *Output Directory* `public`.
- **Cloudflare Pages**: *Build output directory* `public`, sem comando de build.
- **Hospedagem com FTP** (Hostinger, HostGator etc.): envie o conteúdo de `public/` para a pasta do site, em geral `public_html`.
- **GitHub Pages**: só publica a raiz ou a pasta `docs/` de um branch; para publicar `public/`, use o GitHub Actions.

Mantenha `index.html` e `assets/` juntos: a página encontra cada arquivo pelo caminho relativo a ela. Na maioria das hospedagens, nomes de arquivo diferenciam maiúsculas de minúsculas.

## Como o index.html funciona

O site foi capturado com o Website Downloader 3.0. O `index.html` guarda:

1. o registro `wd3-index` (JSON), que liga cada endereço original ao arquivo gravado;
2. o documento original e a maior parte dos arquivos (scripts, estilos, fontes e respostas), embutidos em base64;
3. no fim, o carregador que monta a página a partir disso.

Por isso:

- não reorganize nem renomeie nada dentro de `public/assets/`: os caminhos fazem parte do registro;
- edite o `index.html` com cuidado, e sempre com uma cópia em `backups/`;
- o que não foi capturado é pedido ao endereço original, na internet;
- a lista `blocked` do registro diz o que a página nunca pede: o carregador troca esses endereços por respostas vazias.

## Rastreadores (desativados)

Desde 25/12/2026 a página não carrega as ferramentas de medição e de anúncios da Ton/Stone. Saíram: o Google Tag Manager (e, com ele, Google Analytics, Google Ads e Floodlight), o Amplitude, o Datadog, os pixels de anúncios do Kwai, do Pinterest, da Amazon e da OpenAI, a localização pelo IP (ipapi e ipify) e a pesquisa da Stone. O visual e o funcionamento da página não mudaram.

Como foi feito:

- os endereços deles entraram na lista `blocked` do registro, e nada é enviado a eles;
- o Amplitude não é mais iniciado: saíram do documento os dois marcadores vazios da ilha dele;
- os arquivos deles, que a página não pede mais, foram para `original-capture/assets/`, com os mesmos caminhos (lista em `original-capture/rastreadores.txt`).

Ainda falam com servidores de fora: o aviso de cookies (Securiti), que registra a escolha de cada visitante na conta da Ton na Securiti, e os botões de acessibilidade EqualWeb e VLibras.

Para medir as visitas do seu site, use contas suas (por exemplo, o seu Google Analytics). Para voltar aos rastreadores da Ton, siga `original-capture/rastreadores.txt`.

## Checkout do T3 Smart, do T3, do T2 e do T1

Os quatro botões da seção "Escolha sua Maquininha" ("Pedir T3 Smart", "Pedir T3", "Pedir T2" e "Pedir T1") abrem o seu checkout na mesma aba.

"Pedir T3 Smart", desde 25/12/2026:

https://ton.com.br/checkout/cart/?productId=TONMEGA_TIER_SMART_POS&referrer=E2F67FDF-8DE3-4535-A820-87A6AE34A7AC&userAnticipation=0&userTag=tonmega_tier&utm_medium=invite_share&utm_source=revendedor

"Pedir T3", desde 27/12/2026:

https://ton.com.br/checkout/cart/?productId=TONMEGA_TIER_S920&referrer=E2F67FDF-8DE3-4535-A820-87A6AE34A7AC&userAnticipation=0&userTag=tonmega_tier&utm_medium=invite_share&utm_source=revendedor

"Pedir T2", desde 27/12/2026:

https://ton.com.br/checkout/cart/?productId=TONMEGA_TIER_D195&referrer=E2F67FDF-8DE3-4535-A820-87A6AE34A7AC&userAnticipation=0&userTag=tonmega_tier&utm_medium=invite_share&utm_source=revendedor

"Pedir T1", desde 27/12/2026:

https://ton.com.br/checkout/cart/?productId=TONMEGA_TIER_D150&referrer=E2F67FDF-8DE3-4535-A820-87A6AE34A7AC&userAnticipation=0&userTag=tonmega_tier&utm_medium=invite_share&utm_source=revendedor

Cada endereço aparece em dois lugares do `public/index.html`, e os dois precisam ser idênticos:

- no script da vitrine (`island-showcaseslider.js`, embutido em base64 no bloco `data-wd3-b="57"`), que desenha os botões dos cartões T3 Smart (`refID` `T3_SMART`), T3 (`refID` `T3`), T2 (`refID` `T2`) e T1 (`refID` `T1`);
- na lista `LINKS_LIBERADOS` do carregador, em texto puro no fim do arquivo. Ela traz os únicos links que o carregador deixa abrir.

Os demais links que levam para fora da página, como as redes sociais do rodapé, continuam sem abrir nada. A exceção é o WhatsApp (veja "Botão do WhatsApp").

Os preços dos quatro cartões são os mesmos dos seus checkouts, conferidos em 27/12/2026. Os checkouts do T3 Smart, do T3 e do T2 já aplicam o cupom de 15% do seu link de revendedor, e os cartões foram ajustados para esse valor:

- T3 Smart: de R$ 671,43, 71% OFF, por R$ 163,10 à vista ou 12x de R$ 13,59;
- T3: de R$ 391,92, 72% OFF, por R$ 91,80 à vista ou 12x de R$ 7,65;
- T2: de R$ 151,29, 72% OFF, por R$ 36,01 à vista ou 12x de R$ 3,00.

O checkout do T1 não aplica cupom. Ele mostra de R$ 56,57, 70% OFF, por R$ 16,80 à vista ou 12x de R$ 1,40, os mesmos valores que o cartão já mostrava; por isso o preço do T1 não mudou.

Os preços ficam nos dados das maquininhas, no estado do Fresh dentro do bloco `data-wd3-b="doc"` (campo `price.low` de cada cartão). A parcela o próprio cartão calcula: preço à vista dividido por 12. Se a Ton mudar o preço ou o cupom do seu link, troque o `price.low` do cartão.

## Barra de navegação

Desde 27/12/2026 o topo da página tem uma barra nova, branca e fixa no topo. Ela tem o selo verde com o logo "ton" seguido de "Consultoria", os links das seções e os botões "Fale conosco" e "Pedir Agora". Cada link de seção rola a página suavemente e para com a seção logo abaixo da barra; o "Fale conosco" abre o seu WhatsApp numa aba nova:

| Link | Vai para | Alvo |
| --- | --- | --- |
| selo "ton Consultoria" | topo da página | `#` |
| Maquininhas | "Escolha sua Maquininha" | `#maquininhas` |
| Taxas | "Depois, as taxas variam conforme suas vendas mensais" | `#tiers` |
| Simulação | "Simule as taxas das suas vendas" | `#2026916342-0` |
| Benefícios | "Muito além de uma maquininha de cartão" | `#1143347143-0` |
| Dúvidas | "Ficou com alguma dúvida?" | `#faq` |
| Fale conosco | o seu WhatsApp, numa aba nova, com a mensagem pronta (desde 29/12/2026) | o mesmo endereço do botão do WhatsApp |
| Pedir Agora | "Escolha sua Maquininha" | `#maquininhas` |

Como ela se comporta:

- o link da seção que está na tela fica marcado com um traço verde;
- abaixo de 1180 px de largura (tablet), as seções vão para o menu (≡);
- abaixo de 768 px (celular), o "Fale conosco" vira o ícone verde e o "Pedir Agora" vai para dentro do menu;
- quando o aviso de cookies está no topo (celular e tablet), a barra fica logo abaixo dele e sobe quando ele some;
- os botões que já rolavam até "Escolha sua Maquininha" ("Peça já sua maquininha" e os outros) agora param logo abaixo da barra.

Onde ela está, dentro do bloco `data-wd3-b="doc"` do `public/index.html`:

- o estilo, num `<style>` no `<head>` (todas as classes começam com `cn-`);
- a barra, no `<header class="cn-topo">` da seção do cabeçalho (`3217290552-0`), no lugar do cabeçalho antigo;
- o script, num `<script>` no fim do `<body>`.

Simulação e Benefícios usam os ids que as seções já tinham. O Fresh, que monta a página, redesenha partes dela logo depois de carregar e apagaria um id novo dentro da seção Benefícios. Esse redesenho também passa uma vez pelo cabeçalho: por isso o script da barra guarda o estado dela (posição abaixo do aviso, menu aberto, link marcado) e o reaplica na hora se ele for apagado.

Os dois "Fale conosco" (um na barra e outro no menu) usam o mesmo endereço do botão do WhatsApp, com a mesma mensagem pronta; para trocar, veja "Botão do WhatsApp". No celular, tocar no "Fale conosco" do menu também fecha o menu.

## Botão do WhatsApp

Desde 29/12/2026 a página tem um botão verde flutuante "Peça no WhatsApp" no canto inferior direito da tela, com a borda direita alinhada à da barra do topo. Ele abre o WhatsApp do número 44 99743-6038 numa aba nova, já com a mensagem "Olá! Vim pelo site e quero pedir minha maquininha Ton." escrita na conversa; a pessoa ainda pode mudar o texto antes de enviar. Os dois "Fale conosco" abrem o mesmo endereço, com a mesma mensagem:

```
https://wa.me/5544997436038?text=Ol%C3%A1!%20Vim%20pelo%20site%20e%20quero%20pedir%20minha%20maquininha%20Ton.
```

O tamanho muda com a tela:

| Tela | Botão |
| --- | --- |
| a partir de 768 px | 248 × 64 px, a 24 px do fim da tela |
| celular (abaixo de 768 px) e celular deitado | 52 px de altura, a 16 px do fim da tela |
| abaixo de 360 px | 48 px de altura |

Como ele se comporta:

- no computador, enquanto o aviso de cookies está embaixo da tela, o botão fica logo acima dele e desce quando o aviso é respondido;
- no fim da página, ele encosta 12 px acima da logo "ton Consultoria" do rodapé e sobe junto com ela, sem cobrir a logo, a palavra "Consultoria" nem os ícones das redes sociais; quando a página sobe, ele volta a flutuar no canto;
- o menu aberto da barra e as janelas (como "Mais detalhes") ficam por cima dele;
- não aparece na impressão, e não anima para quem pediu "reduzir movimento" no sistema.

Onde ele está, dentro do bloco `data-wd3-b="doc"` do `public/index.html`:

- o estilo, num `<style>` no `<head>` (todas as classes começam com `cw-`);
- o botão, no `<a class="cw-zap" data-cw-zap>` logo depois da seção da barra do topo, fora das partes que o Fresh redesenha;
- o script, num `<script>` no fim do `<body>`.

Para trocar o número ou a mensagem, mude o endereço em quatro lugares: no botão, nos dois "Fale conosco" e na lista do carregador. Os quatro precisam ficar idênticos: `https://wa.me/55` seguido do DDD e do número, só com dígitos, e depois `?text=` com a mensagem.

1. o `href` do botão `cw-zap`;
2. o `href` dos dois links com a classe `cn-fale` (barra e menu);
3. a lista `LINKS_LIBERADOS` do carregador, em texto puro no fim do arquivo. Sem isso, o carregador bloqueia o link.

A mensagem vai codificada para endereço: cada espaço vira `%20` e cada letra acentuada vira um código (o "á" de "Olá" é `%C3%A1`). Para codificar uma mensagem nova, abra o console do navegador (F12) e rode `encodeURIComponent('sua mensagem')`. Se a mensagem tiver apóstrofo ('), troque-o por `%27`, porque a lista do carregador usa aspas simples. Sem o `?text=` e a mensagem, o WhatsApp abre a conversa vazia.

## Cópias de segurança

A pasta `backups/` guarda as versões anteriores do `index.html`. O nome de cada uma traz a data e a mudança que veio depois dela; `index.backup-2026-12-21.html` é a captura original. Para voltar a uma versão, copie o arquivo para `public/index.html`.

## Antes de publicar

Pontos que dependem de decisão do responsável pelo site:

- **Aviso de cookies**: continua sendo o da Ton (Securiti), e a escolha de cada visitante fica registrada na conta da Ton. Para ter um aviso próprio, ele precisa ser trocado.
- **Links**: o carregador da captura bloqueia links que levam para fora da página. Funcionam os botões que rolam até uma seção (inclusive os da barra do topo), os quatro botões "Pedir", que abrem o seu checkout, e o WhatsApp ("Peça no WhatsApp" e os dois "Fale conosco"); os outros não abrem nada.
- **WhatsApp**: o botão "Peça no WhatsApp" e os dois "Fale conosco" abrem o número 44 99743-6038, com a mensagem pronta "Olá! Vim pelo site e quero pedir minha maquininha Ton.". Para trocar o número ou a mensagem, veja "Botão do WhatsApp".
- **Checkout**: os preços dos quatro cartões foram conferidos com os seus checkouts em 27/12/2026: os do T3 Smart, do T3 e do T2 já com o cupom de 15% do seu link de revendedor; o do T1, que não tem cupom, já era igual. Se a Ton mudar o preço ou o cupom, atualize-os (veja "Checkout do T3 Smart, do T3, do T2 e do T1"). Os links são do plano Ton Mega+; as taxas do resumo do checkout (Pix grátis, débito 0,57%, crédito à vista 0,57%, 12x 7,97%) são as mesmas do topo do site.
- **Marca e textos legais**: a página usa a marca, as imagens e os textos da Ton/Stone, e o texto legal da Stone foi retirado do rodapé.
- **SEO**: o endereço canônico e o `og:url` apontam para a página da Ton (`https://www.ton.com.br/oferta-ton`).
