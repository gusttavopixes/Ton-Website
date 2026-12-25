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

## Cópias de segurança

A pasta `backups/` guarda as versões anteriores do `index.html`. O nome de cada uma traz a data e a mudança que veio depois dela; `index.backup-2026-12-21.html` é a captura original. Para voltar a uma versão, copie o arquivo para `public/index.html`.

## Antes de publicar

Pontos que dependem de decisão do responsável pelo site:

- **Aviso de cookies**: continua sendo o da Ton (Securiti), e a escolha de cada visitante fica registrada na conta da Ton. Para ter um aviso próprio, ele precisa ser trocado.
- **Links**: o carregador da captura bloqueia links que levam para fora da página. Botões que rolam até uma seção funcionam; os outros não abrem nada.
- **Marca e textos legais**: a página usa a marca, as imagens e os textos da Ton/Stone, e o texto legal da Stone foi retirado do rodapé.
- **SEO**: o endereço canônico e o `og:url` apontam para a página da Ton (`https://www.ton.com.br/oferta-ton`).
