# ALTERAÇÕES FINAIS — ATLYS CONSULTORIA (06/12/2026)

Manutenção cirúrgica sobre o protótipo atual. A ordem das seções, os grids, as proporções, os textos não solicitados, a loja, o carrinho, o checkout, as APIs (ViaCEP e BrasilAPI), o chatbot e o WhatsApp `5511941451956` foram preservados.

## Base usada
- HTML: a versão enviada nesta rodada (index, aparelhos, portabilidade, privacidade, termos, 404).
- CSS, JS e imagens: repositório `PRADOZZZ/ATLYS-CONSULTORIA` (main, commit `98ccdb3`). Os arquivos de CSS/JS da rodada de 30/11 não vieram junto, por isso os ícones já colocados no HTML apareciam sem estilo. Esta rodada escreveu o CSS que faltava.
- Backup da versão recebida, antes das alterações, guardado fora do ZIP.

## O que mudou
1. **Hero com foto de fundo.** `assets/img/team/hero-bg.jpg` (reunião de análise com notebook e gráficos) entra como fundo do hero existente, convertida para `hero-bg.webp` (66 KB). Overlay azul-marinho em degradê: mais escuro atrás do texto e mais leve à direita, para a foto aparecer. No celular o degradê é vertical e o recorte muda (`70% 24%` / `74% 20%`). Altura do hero em 1366×768: 586 px, com header, hero e começo da faixa de operadoras na primeira dobra.
2. **Header fixo, preto/cinza semitransparente.** `position:fixed`, `rgba(12,15,20,.78)` com blur, que fica um pouco mais opaco depois de rolar a página. A estrutura, o logo branco, os links, o carrinho, o WhatsApp e o menu mobile continuam os mesmos. O hero e o topo das páginas internas passam por trás do header. `scroll-padding-top` foi ajustado para as âncoras não ficarem cobertas.
3. **Menu mobile.** Agora é fixo logo abaixo do header, opaco (`.97`), com rolagem própria, e fecha com Escape. Em Termos e Privacidade o botão de menu não abria nada abaixo de 1180 px (não existia o menu). Isso foi corrigido.
4. **Dropdown Soluções.** `aria-expanded` e `aria-controls` corretos. Funciona com mouse, clique, Tab, Enter, Seta para baixo e Escape (fecha e devolve o foco ao botão).
5. **Ícones (31 na Home e mais nas outras páginas).** Linha, monocromáticos, em círculos com azul-claro: Para quem é, Serviços (10), Diferenciais, Jornada, Dores, Cenários, Contato, bloco "Portabilidade" do hero, passos de Portabilidade e de Aparelhos. Em fundo escuro o ícone é azul-claro; em fundo claro é azul-marinho.
6. **Numerações decorativas.** Os "1–4" que sobravam em Portabilidade viraram ícones (lupa, gráfico, documento, check). Não há mais 01–10 decorativos. Números reais (5,0, 17, GB, telefones) seguem intactos.
7. **Azul-claro como detalhe.** Bolinha antes dos rótulos de seção, linha do kicker, sublinhado do menu, barra de hover dos serviços, linha da Jornada, checks da Portabilidade, ícones e hover do rodapé. Azul-marinho, branco e cinza continuam dominantes.
8. **Dores.** "Isso parece familiar?" agora tem os 3 itens com título, descrição e ícone (dinheiro, celular, relógio). Os 5 "outros problemas" estão nos Cenários de atuação, no mesmo layout de 3 cartões: Contratos e planos (2 itens), Conectividade (1) e Cobranças e suporte (2), com ícone pequeno na etiqueta.
9. **Logos de clientes.** O fundo dos cartões passou a ser cinza-claro (`#dde1e6`). O logo branco da Luporini recebe cinza médio. Tamanho, espaçamento, velocidade e animação não mudaram.
10. **Imagens dos aparelhos.** Ordem completa de tentativa: imagem principal → fallback → segunda imagem → segundo fallback → placeholder local. Se a segunda foto falhar, sai da rotação. A rotação de 6 s só acontece quando as duas fotos carregaram, são válidas e são diferentes. A mesma cadeia vale para os destaques da Home e para o carrinho.
11. **Card de aparelho esticado na Home.** O atributo `height="640"` deixava cada card com cerca de 680 px de altura e muito espaço vazio. A foto agora respeita o quadro 1:1.
12. **Suavidade.** A linha da Jornada anima com `transform` (antes animava `width`). O clique nos botões tem um leve `scale`. `prefers-reduced-motion` continua respeitado.
13. **Legibilidade.** O aviso "As marcas exibidas pertencem..." estava branco sobre cinza-claro. Agora usa a cor de texto secundário.
14. **Performance.** `preload` da foto do hero em WebP, no lugar de uma imagem que não aparece na primeira dobra.

## O que não mudou
Ordem das seções, grids, proporções, Baskerville, botões, Portabilidade em destaque, Jornada (só ícones e acabamento), esteiras de operadoras, clientes e avaliações, imagens institucionais, loja, filtros, busca, carrinho, checkout, BrasilAPI, ViaCEP, chatbot (inclusive "Melhor horário"), "Solicitar proposta", CSP, HSTS e demais cabeçalhos, SEO (title, description, canonical, OG, sitemap, robots), Privacidade e Termos.

Já estavam corretos no HTML recebido e foram conferidos: Embratel fora da esteira, horário de funcionamento fora do site, frase do hero aplicada e faixa de estatísticas abaixo do hero removida (assumida como a área marcada para remoção).

## Testes feitos (Chromium/Playwright)
- 44 de 44 verificações passaram: dropdown (Enter, Tab, Escape, hover, clique), header fixo, âncora #contato fora do header, ausência de Embratel e de horário, textos das dores, frase do hero, foto de fundo, ausência de números decorativos, tamanho dos ícones, chatbot, menu mobile em 360, 390, 768 e 1024 (por cima do hero, Escape fecha), menu em Termos e Privacidade, 22 produtos, filtros Apple, Samsung, Motorola e 512 GB, busca, carrinho, quantidade, checkout, pedido para o WhatsApp `5511941451956`, nenhum "compra concluída", zero erros de JS.
- Cadeia de imagens simulada: (A) principal e fallback falham → usa a segunda imagem, sem rotação; (B) segunda falha → removida, principal mantida; (C) duas válidas → rotação ativa; (D) sem rede → 22 cards com placeholder local, nenhum quebrado.
- Sem rolagem horizontal nas 6 páginas em 320, 360, 390, 430, 768, 1024, 1180, 1366, 1440 e 1920 px.
- Comparação visual com o original em 1366×768, 1440 e 1920: mesmo layout, mesma hierarquia e mesma proporção da primeira dobra.

## Pendências reais
- **Fotos dos aparelhos NÃO verificadas visualmente.** O ambiente de teste bloqueia os sites externos que hospedam as fotos (53 de 57 endereços). Só as fotos do Galaxy S26 256/512 GB e do fallback do S26 Ultra (host Amazon S3) abriram e conferem com o modelo. Os outros 19 aparelhos precisam ser abertos em `aparelhos.html` num navegador comum ou no preview da Vercel: iPhone 15, 16, 17, 18 Pro 256/512, 18 Pro Max 256/512; Moto G37, G47, G67, G77, Edge 70 Fusion, Edge 70; Galaxy A07, A17, A27, A37, A57, S26 FE, e a foto principal do S26 Ultra. Se alguma foto falhar no navegador, o card mostra a próxima fonte ou o placeholder local, nunca uma imagem quebrada.
- **Solução definitiva:** com autorização de uso, baixar as fotos para `assets/img/phones/` e trocar os links em `products.js`.
- O teste Python antigo (`tests/smoke_test.py`) não rodou aqui porque falta o pacote Python do Playwright. Os mesmos fluxos foram testados com o script Node acima.
- Revisão jurídica de Privacidade e Termos e o teste real de envio pelo WhatsApp continuam pendentes, como antes.

---

# RODADA 2 — MELHORIAS PARA PUBLICAÇÃO (06/12/2026)

Feita sobre a versão publicada, sem mudar layout, ordem das seções ou textos existentes.

## O que entrou
1. **WhatsApp com mensagem pronta.** Todos os botões de WhatsApp abrem a conversa já com o assunto: topo, hero, dores, "Para quem é", Portabilidade, contato, Aparelhos, Termos e Privacidade. Os 8 cards de serviço que não tinham botão ganharam "Falar sobre isso →", com o nome do serviço na mensagem (por exemplo "Olá, quero falar sobre PABX em nuvem para a minha empresa."). O link do pedido da loja continua sendo montado pelo carrinho.
2. **Pausar esteiras (acessibilidade, WCAG 2.2.2).** Botão "Pausar faixa" em Operadoras, Clientes e Avaliações, com `aria-pressed` e o rótulo trocando para "Retomar". As cópias repetidas das esteiras ficam fora do leitor de tela e do Tab. As operadoras ganharam uma lista em texto para leitor de tela. Com "reduzir movimento" ativo, as esteiras ficam paradas e os botões somem.
3. **Microanimações leves.** Os ícones se desenham ao entrar na tela, os cards de Serviços, Cenários e Equipe entram em sequência, e as etapas da Jornada acendem em azul-claro uma depois da outra. Só usam `transform`, `opacity` e traço de SVG, e ficam desligadas com "reduzir movimento".
4. **Performance, sem mudança visual.**
   - O fundo da seção "Isso parece familiar?" deixou de ser `fixed`, que repintava a tela a cada rolagem, e agora está em WebP: 165 KB → 66 KB.
   - Logos de clientes redimensionados: AMS 218 KB → 7 KB, logo.png 129 KB → 33 KB, Livre 82 KB → 18 KB, Tumkus 19 KB → 3 KB.
   - Logo branco 72 KB → 27 KB, logo-tight 255 KB → 68 KB.
5. **SEO.**
   - Imagens de compartilhamento próprias, em `assets/img/social/`: `og-portabilidade.jpg` e `og-aparelhos.jpg`.
   - `og:url`, `og:site_name`, `og:image:alt` e Twitter Card nas páginas principais.
   - Dados estruturados (JSON-LD) com os 10 serviços, logo e descrição. O hash do CSP em `vercel.json` e `_headers` foi atualizado para o novo JSON-LD.
6. **Medição de conversão pronta.** Novo `assets/js/analytics.js`, que não carrega nada externo. Ele registra em `window.dataLayer`:
   - `whatsapp_click`, com a origem de cada botão;
   - `phone_click` e `email_click`;
   - `add_to_cart` e `request_quote`;
   - `checkout_submit`, `form_submit` e `chat_open`.

## Medição: como ativar
Os eventos já são gerados, mas só viram relatório quando houver uma ferramenta conectada:
1. Criar uma propriedade GA4 ou um contêiner do Google Tag Manager da Atlys.
2. Adicionar um aviso de cookies/consentimento (LGPD) antes de carregar o Google.
3. Liberar no CSP (`vercel.json` e `_headers`) os domínios `https://www.googletagmanager.com` e `https://www.google-analytics.com` em `script-src` e `connect-src`.

Se o `gtag` estiver na página, `analytics.js` também envia os eventos para ele.

## Testes
- 20 de 20 novas verificações e 44 de 44 da rodada anterior passaram: pausar e retomar as 3 esteiras, cópias ocultas, 8 links de serviço com mensagem, nenhum WhatsApp vazio na home, eventos de medição, ícones terminando desenhados, reduced motion, OG por página, JSON-LD válido, zero erros de JS.
- Sem rolagem horizontal nas 6 páginas em 10 larguras (320 a 1920 px).

## Pendências reais (dependem da Atlys)
- **Fotos dos aparelhos locais:** este ambiente não acessa os sites de origem e o uso das fotos precisa de autorização. Com as fotos oficiais ou autorizadas em mãos, basta salvar em `assets/img/phones/` e apontar `img`/`img2` em `products.js`. Até lá a cadeia de fallback impede card quebrado.
- **Depoimentos reais do Google:** não foram inventados. Para trocar os cards "Nota 5,0" por comentários reais, enviar 2 ou 3 textos com o nome autorizado pelo cliente.
- **Medição:** precisa do ID do GA4/GTM e do aviso de consentimento (acima).
- Revisão jurídica de Privacidade e Termos e teste real de envio pelo WhatsApp.

## Ajuste 06/12/2026 (noite)
Cenários de atuação ganharam os dois problemas que faltavam da lista do cliente, no mesmo layout: "Falhas de sinal que atrapalham a operação." (Conectividade) e "Falta de controle sobre gastos e consumo." (Contratos e planos). O que falta enviar está em O-QUE-FALTA.md.

---

# RODADA 3 — CONFERÊNCIA DOS 80 ITENS DO ROTEIRO (06/12/2026)

Cada item do roteiro do cliente foi conferido contra o ZIP, com teste automático no navegador onde dá para testar.

## Situação por bloco
| Itens | Tema | Situação |
|---|---|---|
| 1, 67–70 | Base preservada, ordem das seções, grids, textos | OK, nada reorganizado |
| 2–8, 51–52 | Hero com foto de fundo, overlay, recorte no celular, frase do cliente, altura | OK (586 px em 1366×768) |
| 9–12, 49 | Header fixo escuro semitransparente, logo branco, âncoras, menu mobile | OK |
| 13 | Faixa B2B / 5,0 / 17 avaliações removida | OK |
| 14–21, 73 | Ícones de linha em todo o site, sem emojis, sem 01/02/03 | OK (mais de 30 ícones na Home) |
| 17 | Números reais preservados (5,0, 17, GB, telefones) | OK |
| 22–23 | Azul-claro só em detalhes | OK |
| 24–25 | Dores e outros problemas, incluindo "Falhas de sinal" e "Falta de controle sobre gastos e consumo" | OK |
| 26–27 | Horário removido; "Melhor horário" do chatbot mantido | OK |
| 28–30 | Embratel removida; esteira com mesmo movimento | OK |
| 31–32 | Fundo cinza nos logos brancos, mesmo tamanho/animação | OK |
| 33–37, 40, 75 | Fallback das imagens dos aparelhos e rotação de 6 s | OK no código (4 cenários testados) |
| 38–39, 76 | Fotos locais e conferência visual de cada aparelho | **Pendente**: depende das fotos da Atlys |
| 41–48 | Catálogo, botões, Baskerville, Portabilidade, Jornada, serviços, imagens | OK, preservados |
| 50, 53 | 10 larguras de 320 a 1920 px, sem rolagem horizontal | OK |
| 54 | Menu Soluções: aria-expanded, mouse, clique, Tab, Enter, Esc | OK |
| 55–59 | Segurança, APIs, WhatsApp 5511941451956, "Solicitar proposta" | OK, preservados |
| 60–61 | SEO (title, description, canonical, OG, sitemap, robots, 1 H1 por página), Privacidade e Termos | OK |
| 62 | Nada inventado | OK |
| 63–66 | Performance, width/height, lazy, acessibilidade, animações | OK (ver correções abaixo) |
| 71, 77–79 | Backup, ZIP, relatório, comparação visual | OK |

## Correções feitas nesta rodada
- **Salto de layout na seção Equipe.** As fotos da equipe e da reunião tinham `width`/`height` errados (640×720 em fotos horizontais). Antes da foto carregar, o card reservava cerca de 290 px a mais e depois encolhia. Por isso o link "Contato" do menu parava no lugar errado, com o título escondido atrás do header. As dimensões agora são as reais e a âncora para no ponto certo.
- **404:** `noindex` para não aparecer no Google, e dimensões corretas no logo.

## Testes desta rodada
40 de 40 verificações passaram, incluindo zero rolagem horizontal e zero erros de JavaScript em 6 páginas × 10 larguras.


---

# RODADA 4 — PREPARAÇÃO PARA O QUE DEPENDE DA ATLYS (06/12/2026)
- **Fotos locais prontas para entrar.** Cada produto ganhou um nome de foto (`photo`). Ao salvar a imagem em `assets/img/phones/` e listar o nome em `window.PHONE_LOCAL_PHOTOS` (`products.js`), a foto local passa a ser a primeira opção no catálogo, nos destaques da Home e no carrinho. As remotas continuam como reserva. Nenhuma foto nova foi adicionada.
- **Aviso de cookies (LGPD)** em `assets/js/analytics.js`. Fica desligado até preencher `GA4_ID` ou `GTM_ID`. Quando ligado, o Google só carrega após o "Aceitar", a recusa é lembrada e o rodapé ganha "Preferências de cookies". O CSP (`vercel.json` e `_headers`) já libera googletagmanager e google-analytics. A seção 5 da Privacidade foi atualizada (âncora `#cookies`).
- **Documentos:** `PROXIMOS-PASSOS.md`, com lista dos aparelhos, pedido de fotos, autorização de depoimentos, cookies, DNS na Vercel e checklist. `assets/img/phones/README.md` atualizado.
- **Testes:** 40 de 40 verificações do site e 8 de 8 dos novos fluxos passaram. Foram testados: foto local usada primeiro, aviso aparece só com ID, Google não carrega antes do aceite, recusa lembrada e aceite carrega o gtag.

## Rodada 5 — Fotos locais dos aparelhos (06/12/2026)
- 18 fotos enviadas pelo Prado, tratadas (fundo branco, quadradas, JPG otimizado) em `assets/img/phones/`.
- Os 22 cards agora usam foto local: iPhone 15, 16, 17, 18 Pro (256/512), 18 Pro Max (256/512), Moto G37, G47, G67, G77, Edge 70, Edge 70 Fusion, Galaxy A07, A17, A27, A37, A57, S26 FE, S26 (256/512), S26 Ultra.
- Selo "Samsung Care+" removido da foto do S26 Ultra e selos "128GB / 8GB RAM" removidos da tela do A27 (o catálogo anuncia 256 GB).
- iPhone 18 Pro e Pro Max usam a mesma foto (cor Burgundy, oficial da linha 18 Pro).
- iPhone 16: foto preta (225 px, pequena). Atenção: a foto branca usada no iPhone 17 é a mesma imagem enviada antes como iPhone 16 branco e pode ser do 16. Vale confirmar com uma foto oficial do iPhone 17.
- Foto laranja não usada: Cosmic Orange é cor do iPhone 17 Pro e não existe na linha 18 Pro.
- G47 veio duplicada (arquivo idêntico); usada uma vez.

## Rodada 6 — Site completo para entrega (07/12/2026)

**Logo novo**
- Logo novo aplicado em todas as 15 páginas: header, rodapé, abertura (intro), 404 e dados estruturados.
- Versão branca gerada para o header escuro e o rodapé (`assets/img/brand/logo-white.png`); versão colorida em `logo.png` e `logo-tight.png`; símbolo em `icon-mark.png`.
- Favicon novo (`favicon.ico`, `favicon-32.png`, `icon-192.png`, `icon-512.png`, `apple-touch-icon.png`) com o símbolo branco sobre azul-marinho.
- Imagens de compartilhamento (WhatsApp, LinkedIn, Facebook) refeitas com o logo novo: `og-atlys.jpg`, `og-aparelhos.jpg`, `og-portabilidade.jpg` (1200×630).

**Hero**
- Foto institucional com filtro cinza semitranslúcido (foto dessaturada + véu grafite), header preto semitransparente com desfoque. Paleta mantida. Mesmo tratamento nas capas das páginas internas.

**Páginas novas (9)**
- Serviços: `telefonia-movel.html`, `internet-fibra.html`, `pabx-nuvem.html`, `telefonia-fixa.html`, `gestao-contratos.html`, `consultoria-telecom.html`.
- Institucionais: `sobre.html`, `clientes.html`, `contato.html`.
- Cada página tem: capa com foto, trilha de navegação, "o que está incluído" com ícones, para quem é, processo em 4 etapas, perguntas frequentes, outras soluções, formulário para WhatsApp com texto próprio, SEO (título, descrição, canonical, OG) e dados estruturados (Service, Breadcrumb, FAQ).
- Nenhum número, case ou cliente foi inventado. Os únicos números são os públicos que o site já usava (5,0 e 17 avaliações no Google).
- Menu "Soluções" com as 8 soluções em duas colunas, menu do celular com grupo "Soluções", rodapé com 4 colunas e contatos clicáveis, iguais em todas as páginas.
- Na home, os links "Falar sobre isso" dos serviços passaram a "Saiba mais →", levando à página de cada serviço. A ordem das seções da home não mudou.
- `sitemap.xml` com as 14 páginas indexáveis; CSP (`vercel.json` e `_headers`) com o hash de cada bloco de dados estruturados.

**Aparelho somente com plano**
- Aviso "Aparelho disponível somente na contratação de plano" no topo da loja, na seção de aparelhos da home, em cada card ("Somente com plano"), no carrinho, no checkout e na mensagem do pedido enviada ao WhatsApp.

**Depoimento**
- "Antes da Atlys, eu pagava um absurdo nas contas. Depois que a Atlys entrou, meus gastos caíram pela metade." — assinado como "Cliente Atlys" (sem nome até a Atlys autorizar). Aparece na home (avaliações), em Clientes, em Sobre e em Gestão de contratos. Não foi transformado em estatística.

**Ícones e animações**
- Ícones outline monocromáticos novos: localização no hero, estrela/conversa/prédio nos números, maleta/ferramenta na equipe, enviar nos botões de formulário, telefone/WhatsApp/e-mail/endereço no rodapé, ícones no menu de soluções.
- Microanimações só com transform/opacity: desenho dos ícones ao aparecer, cards que sobem no hover, setas que avançam, contagem dos números 5,0 e 17, barra de progresso de leitura, perguntas frequentes com seta que gira. Tudo desligado com "reduzir movimento" (`assets/js/motion.js`).

**Antispam, acessibilidade e desempenho**
- Honeypot e tempo mínimo de preenchimento ativos e testados em todos os formulários (home, contato, serviços, portabilidade, checkout).
- Lighthouse (local): desempenho 98–100, acessibilidade 100, boas práticas 100, SEO 100 nas páginas testadas (index, aparelhos, sobre, contato, clientes, portabilidade, telefonia móvel). Na loja, boas práticas marca 96 só porque o ambiente de teste bloqueia as fotos externas de reserva.
- Corrigido: contraste de textos pequenos, ordem de títulos do rodapé, menu de celular duplicado em Privacidade e Termos.

**Testes**: 15 páginas × 10 larguras sem quebra de layout e sem erros; nenhuma violação de CSP com o cabeçalho real; nenhum link interno quebrado; fluxo do carrinho até o WhatsApp funcionando.

## Rodada 7 (07/12/2026): site pronto para publicação

**Novas páginas (23 no total, mais /en/)**
- `simulador.html`: simulador de economia em 3 etapas. O resultado é qualitativo (onde costuma haver ajuste), sem porcentagem nem valor prometido, e termina com a mensagem pronta no WhatsApp.
- `faq.html`: perguntas frequentes (portabilidade, prazos, multas e fidelidade, aparelho somente com plano, atendimento, o que é analisado), com dados estruturados FAQPage.
- `blog.html` + 4 artigos: reduzir conta de telefonia, portabilidade empresarial, sinais de plano desatualizado, link dedicado ou banda larga. Textos gerais, sem números inventados, com dados Article.
- `en/index.html`: home em inglês, com seletor PT/EN no topo e `hreflang` nas duas versões.

**Home**
- Novo topo: degradê azul-marinho à esquerda, foto em cinza à direita, selo em pílula, título grande em Baskerville, botão principal + "Ver serviços" contornado.
- Faixa de cards no rodapé do topo só com dados reais (5,0 e 17 avaliações no Google, diagnóstico gratuito).
- Menu com itens em pílula sobre o header escuro semitransparente.
- Cards de serviço levam às páginas de cada serviço; chamada "Simular economia".

**Formulários**: contato, portabilidade e checkout em etapas com barra de progresso, Voltar/Continuar e Enter avançando. Campos, proteção anti-robô e busca de CNPJ/CEP mantidos.

**Google**: avaliações e mapa configuráveis em `assets/js/site-config.js` (`googleReviewsUrl`, `googleMapEmbedUrl`). Enquanto vazios, os links levam à busca do Google e o mapa usa a busca pelo nome.

**Visual e animações**
- Azul-claro (#7cc0f4) nos detalhes: foco dos campos, brilho nos botões, linha superior nas seções escuras, sublinhado nos links do rodapé, linha no topo dos cards ao passar o mouse, marcadores com halo, barra animada nos rótulos.
- Barra de leitura nos artigos, contadores, ícones desenhados ao aparecer, entrada escalonada dos cards. Tudo com transform/opacity e respeitando "reduzir movimento".
- Correções: títulos pequenos (FAQ, CTA, simulador, Google), ordem de títulos no rodapé, contraste de avisos, menu duplicado em Termos/Privacidade.

**Técnico**: `sitemap.xml` com 22 URLs e alternância PT/EN; CSP com 14 hashes de dados estruturados (vercel.json e _headers); `frame-src` liberado para o mapa do Google.

**Auditoria final**
- 23 páginas × 10 larguras (320 a 1920 px): sem rolagem lateral e sem erros de JavaScript. Testes funcionais 40/40.
- CSP real sem violações, nenhum link quebrado, SEO em todas as páginas, aviso "somente com plano" em todos os pontos, depoimento sem "50%".
- Lighthouse (desempenho/acessibilidade/boas práticas/SEO): home 98/100/100/100; EN, simulador, FAQ, blog, artigo, clientes e contato 99/100/100/100; aparelhos 100/100/96/100 (o 96 vem de imagens externas bloqueadas no ambiente de teste).

### Correção 07/12/2026: navegação abrindo os arquivos do computador
- O seletor EN e os links para a home em inglês e de volta ao português apontavam para a pasta (`en/`, `../`). Abrindo os arquivos direto do disco, o navegador mostrava a lista de arquivos da pasta. Agora apontam para `en/index.html` e `../index.html`. O canonical e o hreflang continuam com a URL limpa.
- Conferido abrindo por file://: 23 páginas, todos os links internos levam a arquivos existentes, sem imagens quebradas nem erros de JavaScript; troca PT→EN→PT e logo funcionando. A auditoria via HTTP com a CSP real continua com 0 falhas.

### Ajuste 07/12/2026: respiro nos cards de aparelhos
- Mais espaço entre a fileira de especificações, a faixa "Somente com plano" e "Consultar condições", e mais espaço entre os próprios chips, nos 22 cards. O tamanho do card continua proporcional.
- Corrigido o texto alternativo da foto principal de cada card (agora traz o modelo e o armazenamento, por exemplo "iPhone 15 256 GB").
- Testes: 40/40, auditoria com CSP 0 falhas, navegação por file:// 0 falhas.

## Rodada 8 (07/12/2026): refinamentos antes do deploy

**Conversão**
- Páginas de serviço: o topo agora oferece "Solicitar análise gratuita da fatura" (formulário da página) e "Simular economia". Entre o processo e a FAQ entrou uma chamada "Próximo passo" com pergunta específica de cada serviço e botão "Enviar fatura para análise" (WhatsApp com mensagem pronta do serviço). O formulário passou a se chamar "Solicitar análise gratuita".
- Artigos do blog: botões "Simular economia" e "Enviar fatura para análise" (mensagem cita o artigo) no topo e no fim.

**Versão em inglês**
- Menu, logo e botões ficam dentro da home em inglês (âncoras: serviços, portabilidade, aparelhos, quem somos, clientes, contato). O carrinho saiu do menu EN.
- A loja de aparelhos e as páginas do rodapé continuam em português, sempre marcadas ("in Portuguese" ou selo PT), com `hreflang="pt-BR"`.
- O formulário EN funciona sozinho: valida, abre o WhatsApp com a mensagem em inglês e não sai da página.

**Logos de clientes**: os 22 logos agora são WebP com fundo transparente (fundos brancos removidos só pelas bordas, preservando partes brancas internas como a cruz da Vera Cruz e o texto da Mavi). O logo branco da Luporini mantém o card cinza. `images.png` virou `images-tecnologia.webp` e o `logo.png` genérico virou `na-locadora.webp` (com o nome N.A Locadora, que é o que o logo mostra).

**iPhone 18 Pro e Pro Max**: não há foto real diferente para o Pro Max (a laranja é do 17 Pro). Os dois continuam com a mesma foto Burgundy, e a foto do Pro Max entrou na lista de pendências.

**Compartilhamento**: imagens próprias (`og-simulador.jpg`, `og-blog.jpg` e uma por artigo) no mesmo padrão das existentes, ligadas em og:image, twitter:image e nos dados Article.

**Deploy e desempenho**
- `.vercelignore` exclui os .md e .txt internos (mantém `robots.txt`), `tests/`, `assets/img/institutional/originals/` e `_headers`. Conferido que nenhuma página referencia esses arquivos.
- `logo.png` de 197 KB para 14 KB (também `logo-tight.png` 69→15 KB e `icon-mark.png` 32→5 KB), sem perda visível.
- Removidos `team/hero-bg.jpg` e `team/pain-bg.jpg`; o CSS usa as versões .webp.

**Configuração central** (`assets/js/site-config.js`): WhatsApp, telefone, e-mail e redes sociais num só lugar. O HTML mantém os valores escritos (Google e navegação sem JavaScript); o script só troca links e textos quando o valor muda. Carrinho, simulador e chat também leem o WhatsApp daqui. Redes sociais aparecem no rodapé só quando preenchidas.

**Acabamento**
- Menos brilho repetido: saíram o anel de brilho dos botões, as linhas em degradê no topo das seções escuras, o halo dos ícones e as animações em loop (ícones flutuando, ponto pulsando, ícone do aviso de plano).
- Ícones: um só estilo de contorno (1,7, pontas arredondadas).
- Textos: "Uma jornada consultiva, clara e monitorável" virou "Da fatura atual ao contrato acompanhado", com as quatro etapas reais no subtítulo; o blog virou "Guias de telecom para quem paga a conta".

**Auditoria**
- 23 páginas × 10 larguras: sem rolagem lateral e sem erros (40/40).
- CSP real sem violações (14 hashes recalculados), nenhum link quebrado, SEO em todas as páginas.
- Navegação por file:// com 0 falhas.
- 21 checagens novas desta rodada OK: idioma da versão EN, formulário EN, logos WebP, troca de contato pelo site-config, CTAs dos serviços e do blog, imagens de compartilhamento e arquivos excluídos do deploy.
- Lighthouse (desempenho/acessibilidade/boas práticas/SEO):
  - home 99/100/100/100;
  - EN 98/100/100/100;
  - internet e fibra, clientes e artigo 99/100/100/100.

## Rodada 9 (07/12/2026): novo título, recursos interativos, bastidores e acabamento

**Título do topo**: "Você cuida do negócio. *A Atlys cuida da sua empresa.*" A primeira frase trocou "Sua empresa" por "Você" para não repetir "empresa". Em inglês: "You run your business. *Atlys takes care of your company.*" O título da página e as imagens de compartilhamento não usavam a frase.

**Recursos interativos**
- **Comparador de tipos de plano** (Telefonia móvel): franquia individual, compartilhada e linhas só de dados, sem preços. Duas perguntas destacam a modalidade que costuma combinar, e o botão abre o WhatsApp com o perfil.
- **Checklist "Sua fatura tem esses problemas?"** (Simulador): 8 perguntas de sim/não, contagem "x de 8" e botão "Enviar fatura para análise" com os itens marcados.
- **Jornada interativa** (home, A Atlys, serviços, EN): clicar na etapa, ou usar as setas do teclado, mostra "O que a Atlys faz" e "O que você recebe".
- **Comparar aparelhos** (loja): marque 2 ou 3 e veja lado a lado. Inclui "Somente com plano" e o botão "Solicitar proposta".
- **"Me ligue"**: no rodapé, nos cartões de contato e no menu do celular. Pede só nome e telefone e segue o mesmo fluxo dos formulários, com anti-robô.
- **Movimento e visual**:
  - contadores só com 5,0 e 17;
  - header que encolhe ao rolar;
  - barra de leitura só nos artigos;
  - mapa do Brasil em linhas azul-claras na faixa de operadoras;
  - transição suave entre páginas (View Transitions; sem suporte, a navegação segue normal).

**Bastidores** (tudo desligado até preencher `assets/js/site-config.js`)
- **Formulários por e-mail**: Formspree ou Web3Forms (`leadEndpoint`). Se o envio falhar, o visitante segue pelo WhatsApp.
- **Planilha de leads**: Google Apps Script pronto em `integracoes/google-apps-script-leads.gs` (`sheetEndpoint`). Registra data, serviço, página, origem e UTM, e também os pedidos da loja.
- **Dados LocalBusiness** na home, sem horário. O link do perfil do Google (`googleReviewsUrl`) entra como `sameAs`.
- **`/health`** para monitoramento, com passo a passo do UptimeRobot e do Better Stack.
- **Política de Cookies** (`politica-de-cookies.html`): lista o que o site guarda e traz o contato do encarregado LGPD (`dpoName`/`dpoEmail`). O link está no rodapé e no Aviso de Privacidade.
- **Resumo em PDF** gerado no próprio aparelho, no simulador e no checklist, com o logo e a nota "Estimativa qualitativa".
- **PWA leve**:
  - manifest e ícones;
  - service worker que busca HTML, CSS e JS sempre na rede primeiro, para não prender versão antiga;
  - imagens em cache.
- **CSP**: liberados `connect-src`/`form-action` só para Formspree, Web3Forms e Google Apps Script, além de `worker-src` e `manifest-src` próprios. São 15 hashes.

**Acabamento**
- Ilustrações em linha azul-clara nas 6 páginas de serviço. Elas se desenham ao aparecer.
- Cards de serviço: o ícone se desenha e a borda fica azul-clara no hover.
- Contorno azul-claro no foco por teclado em links, botões e campos.
- Numerais oldstyle no texto corrido e números alinhados em preços, especificações e contagens. Aspas, apóstrofos e travessões tipográficos.
- Um só tratamento de cor nas fotos (cinza azulado puxando para o marinho, igual ao topo): fotos institucionais, equipe e fundos.

**Auditoria**
- Testes antigos: 40/40 (23+1 páginas × 10 larguras), CSP real sem violações, links ok, navegação por file:// ok.
- 24 checagens dos recursos interativos e 12 dos bastidores passaram, incluindo:
  - e-mail ok e com falha;
  - planilha com UTM;
  - "nada sai do site sem configuração";
  - service worker sem prender versão antiga;
  - /health.
- Lighthouse:
  - home 99/100/100/100;
  - simulador 99/100/100/100;
  - telefonia móvel 99/97→100 após ajuste de contraste;
  - cookies 100/100/100/100;
  - aparelhos 100/100/96/100 (imagens externas bloqueadas no teste).


## Rodada 10 (08/12/2026): planos por operadora
- Nova seção "Planos" em `telefonia-movel.html` (`#planos`), com abas Vivo, Claro e TIM. Cada aba tem cards em carrossel com setas e rolagem por toque. Links diretos: `#planos-vivo`, `#planos-claro`, `#planos-tim`.
- 21 cards: Vivo (4), Claro (6), TIM portabilidade (3: 21, 40 e 70 GB) e portfólio TIM (8). Ofertas de portabilidade com selo próprio (Vivo 10 GB "Exclusivo portabilidade", Vivo 100 GB "+20 GB na portabilidade", grupo "Ofertas portabilidade" da TIM).
- Aviso em destaque: condições exclusivas para novos clientes, linhas novas e portabilidade. Renovação e renegociação com a mesma operadora recebem proposta após análise do contrato.
- Nota de valores sujeitos a alteração, validade das ofertas TIM (04/01/2027) e restrição de voz em PR e SC no portfólio TIM.
- Cada card tem "Quero este plano", que abre o WhatsApp com operadora, plano e preço preenchidos.
- Botão do topo da página agora leva aos planos.
- Espaço reservado em `internet-fibra.html` para a tabela de internet fixa, usando o mesmo componente.
- Acessível por teclado (setas entre abas), respeita movimento reduzido, sem animação em loop.

- Ajuste (08/12/2026): preços removidos dos cards, porque o material é de uso interno. Cada card mostra "Valores e condições sob consulta" e o botão "Consultar condições" (WhatsApp sem preço na mensagem). Vivo 100 GB agora aparece como no material: 100 GB + 3 GB DAUTO, 113 GB no total, selo "+20 GB bônus portabilidade".


## Rodada 11 (10/12/2026): internet fixa e consulta de viabilidade
- Nova seção "Planos por operadora" em `internet-fibra.html` (`#planos-internet`): abas TIM, Claro, Vivo e Algar, com 22 cards em carrossel ordenados por velocidade (100 Mega a 10 Giga). Sem preços (material de uso interno).
- TIM Ultrafibra 1 Giga (válida até 05/01/2027); Claro Essencial dia a dia (400, 600, 800 Mega) e Gigavelocidades (1, 5, 10 Giga); Vivo Fibra 1P (400 Mega a 10 Giga); Algar PME (500, 700, 800 Mega, combo 800 Mega, 1 Giga e Link Essence 100 e 300 Mega).
- Tabela "Compare por velocidade": mostra quais operadoras têm cada velocidade e abre a aba da operadora ao tocar. Links diretos: `#internet-tim`, `#internet-claro`, `#internet-vivo`, `#internet-algar`.
- Aviso "Venda mediante consulta de viabilidade técnica" e nota de condições sujeitas a alteração.
- Formulário de viabilidade em 3 etapas no fim da página (`#viabilidade`): endereço completo (CEP, rua, número, complemento, bairro, cidade, estado), operadora e plano de interesse, e contato. O CEP preenche rua, bairro, cidade e estado automaticamente. O botão de cada card já preenche a operadora e o plano.
- Topo da página: "Consultar viabilidade do endereço" e "Ver planos por operadora".
- Correção geral: o link "Me ligue" nos cartões de contato escuros ganhou contraste.
- O script das abas agora serve as duas páginas (móvel e internet).

## Rodada 12 (11/12/2026): PABX em nuvem net2phone e polimento geral
- `pabx-nuvem.html`: nova seção "PABX em nuvem net2phone Unite" (chamadas, reuniões e mensagens, com imagem dos aparelhos da apresentação), "Lista de recursos" em 9 abas (sistema, chamadas, mobilidade, reuniões, IA, gestão, integrações, segurança e números), planos Essencial, Profissional e Ultimate sem valores ("Consultar condições" no WhatsApp) e complementos. Nada da proposta comercial do PDF (cliente, valores, link) foi usado.
- Topo da página: "Ver planos e consultar condições" e "Ver todos os recursos".
- Telas largas (1600 px ou mais): conteúdo um pouco mais largo, menos sobra nas laterais.
- Títulos e parágrafos com quebra de linha equilibrada.
- Seções "O que está incluído": o texto acompanha a lista ao rolar, sem vazio embaixo.
- Carrosséis de planos: 3 cards ocupam a largura toda; card único (TIM internet) vira destaque horizontal.
- Micro-interações: cards de plano sobem levemente no hover, troca de aba com fade curto, linha da tabela destacada no hover. Tudo desligado com "reduzir movimento".
- Removida a última animação em loop (bloco flutuante do hero).

## Rodada 13 (11/12/2026): acabamento final, home enxuta e novas interações
- Regra do cliente: nada de tópicos numerados. Passos de formulário, consulta de viabilidade, jornada e PDF do simulador agora usam ícones ou marcadores.
- Topo das páginas internas (10 páginas): quadro ao lado com 3 passos ilustrados por ícones e um link de ação próprio de cada serviço. Some no celular para o topo continuar curto.
- Faixa final "Quer saber o que a sua empresa pode ajustar?" antes do rodapé nas páginas que não tinham chamada final.
- Fotos de conteúdo aparecem com revelação suave uma única vez; cabeçalho ganha sombra ao rolar (já encolhia).
- Home enxuta, como resumo: hero, operadoras, dores, portabilidade, serviços, diferenciais, "Como a Atlys trabalha" compacto, clientes, avaliações e contato. Conteúdo redistribuído, sem perda: "Para quem é" → Sobre; "Cenários de atuação" → Clientes; "Aparelhos em destaque" → Telefonia móvel; "A Atlys" e "Equipe" já existiam em Sobre.
- Linha do tempo interativa "Como a Atlys trabalha" (6 etapas com ícones) em Sobre; na home, versão compacta com link.
- Montador de PABX em `pabx-nuvem.html#montador`: usuários, recursos e destinos → plano net2phone sugerido, complementos e WhatsApp com o resumo. Sem preço.
- Dúvidas das 6 páginas de serviço viraram cards que giram ao toque (pergunta na frente, resposta no verso), com teclado e movimento reduzido.

## Rodada 14 (11/12/2026): páginas internas em inglês
- 11 páginas novas em `en/`: portabilidade, telefonia-movel, internet-fibra, pabx-nuvem, telefonia-fixa, gestao-contratos, consultoria-telecom, sobre, clientes, contato e faq. Mesmo visual, mesmos componentes, textos e WhatsApp em inglês.
- Menu, rodapé e cards da versão EN apontam para essas páginas. O que continua só em português (aparelhos, simulador, blog, privacidade, termos, cookies) segue marcado com a etiqueta "PT".
- Seletor PT/EN de cada página interna leva à mesma página no outro idioma (antes ia sempre para a home).
- `hreflang` entre PT e EN em cada par de páginas e `sitemap.xml` com as 11 URLs novas (34 no total).
- Textos gerados por JS em inglês nas páginas EN: mensagens da consulta de CEP e o montador de PABX (plano, justificativa, complementos e resumo do WhatsApp).
- Os nomes dos campos do formulário continuam em português, para a planilha e o e-mail de leads chegarem no mesmo formato.

## Rodada 15 (11/12/2026): home curta, visual mais profissional e mais claro
- Topo da home cabe inteiro na primeira tela de notebooks (testado de 1024×600 a 1920×950). Margens laterais maiores em telas médias.
- Nova foto de fundo no topo: sala de reunião em tom cinza-azulado (`assets/img/team/hero-home.webp`), sem pessoa posando e sem manchas de brilho. Para usar uma foto real da Atlys, basta substituir esse arquivo.
- Título do topo mais firme (sem troca para itálico), linha fina no lugar do selo em pílula, botões retos e faixa fina com 5,0, 17 avaliações e diagnóstico gratuito.
- Home de ~10 seções para 5: topo, operadoras, soluções (6 cards que levam às páginas), "Isso parece familiar?", prova social (5,0 + depoimento) e chamada final. Nada foi apagado do site: portabilidade, diferenciais, jornada, clientes e formulário/mapa seguem nas páginas próprias.
- Cabeçalho: Soluções, A Atlys, Clientes e Contato. O Simulador entrou no menu Soluções e o Blog fica no rodapé. O carrinho só aparece com aparelho adicionado. O botão flutuante "Fale conosco" só aparece depois que a pessoa rola a página.
- Site mais claro: seções que eram navy (jornada, clientes, dores) agora têm fundo claro. Navy fica no cabeçalho, topo, faixa final e rodapé.
- Ícones de traço fino sem círculos coloridos; cantos retos em botões, abas e selos; linhas e divisores em prata; azul-claro em detalhes (sublinhado de títulos, realces, hovers).
- Operadoras em fileira estática e monocromática (sem caixas nem faixa rolando), mantendo o mapa do Brasil em linhas.
- Desenhos de fundo em traço fino azul-claro, um por tópico, em `assets/img/deco/` (wi-fi, dinheiro, telefone, contrato, celular, portabilidade, gráfico, rede, mapa). Para mudar a cor, troque `#7cc0f4` dentro dos SVGs.
- Versão EN acompanha: home enxuta, mesmo cabeçalho e detalhes da jornada em inglês nas páginas internas.

## Rodada 16 (11/12/2026): pedidos do cliente
- Topo da home com os textos do cliente: selo "Soluções integradas em Telecom", título "Sua empresa foca no negócio. A Atlys cuida da telefonia e da internet." e o novo subtítulo. A versão EN e a descrição de compartilhamento (og:description) acompanham.
- Seção de problemas da home com os textos finais do cliente e o layout do mockup: fundo em degradê navy, chamada e destaque do título em azul-claro, botão "Quero revisar meus contratos", 5 problemas num card com ✓ e a frase "Sua empresa cuida do negócio. A Atlys cuida da telecom.".
- Nova tipografia em todo o site: Manrope nos títulos (topo em ExtraBold 800, seções em Bold 700) e Inter nos textos. As fontes ficam no próprio site, em `assets/fonts`, sob a licença OFL. Os destaques em itálico serifado viraram destaque por cor.
- Ajustes para a fonte nova: o topo continua cabendo em notebooks de pouca altura, e textos longos quebram em celulares de 320 px.

## Rodada 17 (2026-12-11)
- Home: seção de problemas com a versão curta do cliente (sem eyebrow, título "Reduza os custos de telecom e controle seus contratos.", 5 itens curtos). EN equivalente.
- Sobre: "Para quem é a Atlys" refeita com os textos do cliente (perfis com marcador simples, faixa final "Quer saber onde sua empresa pode economizar?"). EN equivalente.
- Sobre: "Como funciona o atendimento da Atlys" com as 5 etapas do cliente em cards (3 + 2), ícones de traço fino no lugar de números, botão "Solicitar análise de telecom". Substitui a linha do tempo de 6 etapas. EN equivalente.
- Cores: azuis da logo como cores da marca (marinho #00205d, azul #003ea4). Azul claro de detalhe derivado do azul da logo (#86b0f3) em linhas, ícones e desenhos de fundo.
- Páginas de serviço reorganizadas por página (ordem própria, menos blocos repetidos) e títulos menos genéricos.
- Desenhos de fundo em traço fino viram marca do site: 5 desenhos novos (análise de fatura, prédios, processo, proteção, suporte), mesmo traço e azul claro da logo, em mais 44 seções (PT e EN), incluindo as seções novas do cliente.
- Visual mais autoral: rodapé sem a fórmula de três palavras; "Para quem é:" virou frase própria em cada serviço; formulários com título e texto próprios por página; Sobre sem o bloco de diferenciais repetido; Consultoria sem a jornada genérica (o processo oficial está em Sobre); Clientes sem os cenários genéricos; textos da equipe e de Contato mais diretos.

## Rodada 18 (2026-12-11)
- As 6 páginas de serviço abrem, logo após o topo, no formato da seção de problemas do cliente (degradê com os azuis da logo, título curto, botão e card com ✓), com conteúdo próprio de cada serviço. Esse bloco substitui o antigo bloco de 4 cards "O que a Atlys faz". PT e EN.
- Faixa "Tem a última fatura aí?" com botão para enviar a fatura no WhatsApp (mensagem pronta), antes das dúvidas em cada serviço. Na home, o botão principal da faixa final virou "Enviar fatura no WhatsApp".
- Desenhos de traço fino em mais 28 seções (blog, páginas legais, 404 e seções que estavam lisas) e o mapa do Brasil no rodapé.
- Degradê da seção de problemas ajustado aos azuis da logo.

## Rodada 19 (2026-12-16)
- Logo oficial (símbolo + Atlys CONSULTORIA) enviada pelo Prado em todas as páginas: topo e rodapé com o símbolo nas cores da logo, favicons, ícones do app, logo do PDF e imagens de compartilhamento (og-*.jpg).
- Logos reais das operadoras (TIM Empresas, Claro Empresas, Vivo Empresas, Algar Telecom, net2phone) em assets/img/operadoras/*.webp: faixa da home, abas de planos (móvel e internet) e PABX.
- Home: faixa das operadoras com os textos do cliente; novo texto em "Escolha por onde começar"; topo sem a linha "Comparação entre operadoras…"; "Como funciona o atendimento" também na home. PT e EN.
- Home na ordem pedida pelo cliente no vídeo: topo, operadoras, problemas, soluções, como funciona, avaliações, contato. A seção de problemas tem um desenho de conexão discreto no fundo.
- Desenhos de fundo redesenhados só com temas de rede e tecnologia (servidor, circuito, torre de sinal, fibra, nuvem conectada, globo, chip, conexão), mesmo traço fino e azul claro da logo.
- Logos das operadoras menores, em preto e branco, com a cor original ao passar o mouse ou tocar (e na aba selecionada).
- Telefonia móvel: título "Planos de Telefonia Móvel / Sob Medida para / Sua Equipe"; cabeçalho dos planos "Conheça os planos empresariais da Vivo, Claro e TIM" + "Compare franquias, benefícios e condições exclusivas…"; sem a validade da oferta da TIM (também na internet fibra). PT e EN.
- Capa da home: imagem escolhida pelo cliente (consultor ao telefone com a Ponte Estaiada), em WebP (assets/img/team/hero-capa.webp e hero-capa-1200.webp para celular), com o rosto preservado no notebook e no celular. PT e EN.

## Rodada 20 (16/12/2026)
- Capas enviadas pelo cliente em todas as páginas (PT e EN): gestão (gestao-contratos, simulador, blog, blog-reduzir), parceria (sobre, clientes, consultoria-telecom, faq), portabilidade (portabilidade, blog-portabilidade), aparelhos, internet (internet-fibra, blog-link-dedicado), pabx (pabx-nuvem, telefonia-fixa, contato), móvel (telefonia-movel, blog-sinais). Arquivos em assets/img/pages/capa-*.webp (+ -900 para celular).
- CTA único "Solicitar análise de telecom" (EN "Request a telecom review"). Mantidos de propósito: "Solicitar proposta" no checkout da loja de aparelhos e "Solicitar proposta e abrir WhatsApp" (pedido de aparelho, ação diferente). "Enviar fatura para análise" virou "Enviar fatura no WhatsApp".
- Faixa curta com as 5 etapas (texto do cliente) antes da faixa da fatura nas 7 páginas de serviço, com link "Ver cada etapa" para sobre.html#como-funciona.
- Clientes: seção #casos pronta e OCULTA (atributo hidden) para os casos reais. Preencher e remover "hidden".
- Título das operadoras: "Somos parceiros dos principais canais das operadoras."
- Faixa das operadoras virou seção própria (fundo cinza claro, mais espaço, sem o mapa atrás do texto); os 5 logos agora têm o mesmo tratamento: logo recortado em fundo transparente, mesmo tamanho ótico, cartões brancos iguais, cinza e cor ao passar o mouse. As abas de planos usam os mesmos arquivos.
- Seção azul "Reduza os custos…": desenho em linha (fatura + barras caindo + linha de tendência com nós) acima do título, sem ficar atrás do texto (assets/img/deco/custos.svg).
- Imagens de compartilhamento (og-*.jpg) refeitas com as novas capas; novas para móvel, internet, PABX, fixa, gestão, consultoria e sobre.

## Rodada 21 (17/12/2026)
- Rodapé: novo bloco "Contato e endereço" com telefones, WhatsApp, e-mail, endereço completo e mapa do Google (com botão "Abrir no Google Maps"); nas páginas Contato e Cases o bloco fica sem mapa, porque a página já tem um.
- Telefones não se repetem mais: a lista de contatos ao lado do formulário das páginas de serviço foi retirada (fica a do rodapé).
- Home: título "Sua empresa cuida do negócio. A Atlys cuida da telefonia e Internet." e seção de soluções "Soluções em telecom para a sua empresa."
- Cases reais do cliente (7, texto do cliente) no início da página clientes.html (#casos), com ícone por segmento; menu "Clientes" virou "Cases"; destaque de 3 cases na home (40%, 30%, 70%).
