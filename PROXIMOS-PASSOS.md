# ATLYS — PRÓXIMOS PASSOS PARA PUBLICAÇÃO

Tudo que dependia só do site já está pronto. Este documento traz o que a Atlys precisa enviar ou fazer, com mensagens prontas para copiar.

---

## 1. Fotos dos aparelhos

### Lista (19 fotos de frente; a de costas é opcional)
| # | Marca | Aparelho | Armazenamento | Arquivo (frente) | Arquivo (costas, opcional) |
|---|---|---|---|---|---|
| 1 | Apple | iPhone 15 | 256 GB | ip15.jpg | ip15-2.jpg |
| 2 | Apple | iPhone 16 | 256 GB | ip16.jpg | ip16-2.jpg |
| 3 | Apple | iPhone 17 | 256 GB | ip17.jpg | ip17-2.jpg |
| 4 | Apple | iPhone 18 Pro | 256 e 512 GB | ip18-pro.jpg | ip18-pro-2.jpg |
| 5 | Apple | iPhone 18 Pro Max | 256 e 512 GB | ip18-pro-max.jpg | ip18-pro-max-2.jpg |
| 6 | Motorola | Moto G37 5G | 128 GB | moto-g37.jpg | moto-g37-2.jpg |
| 7 | Motorola | Moto G47 5G | 128 GB | moto-g47.jpg | moto-g47-2.jpg |
| 8 | Motorola | Moto G67 5G | 256 GB | moto-g67.jpg | moto-g67-2.jpg |
| 9 | Motorola | Moto G77 5G | 256 GB | moto-g77.jpg | moto-g77-2.jpg |
| 10 | Motorola | Moto Edge 70 Fusion 5G | 256 GB | moto-edge70-fusion.jpg | moto-edge70-fusion-2.jpg |
| 11 | Motorola | Moto Edge 70 5G | 512 GB | moto-edge70.jpg | moto-edge70-2.jpg |
| 12 | Samsung | Galaxy A07 5G | 128 GB | galaxy-a07.jpg | galaxy-a07-2.jpg |
| 13 | Samsung | Galaxy A17 5G | 128 GB | galaxy-a17.jpg | galaxy-a17-2.jpg |
| 14 | Samsung | Galaxy A27 5G | 256 GB | galaxy-a27.jpg | galaxy-a27-2.jpg |
| 15 | Samsung | Galaxy A37 5G | 256 GB | galaxy-a37.jpg | galaxy-a37-2.jpg |
| 16 | Samsung | Galaxy A57 5G | 256 GB | galaxy-a57.jpg | galaxy-a57-2.jpg |
| 17 | Samsung | Galaxy S26 FE 5G | 256 GB | galaxy-s26-fe.jpg | galaxy-s26-fe-2.jpg |
| 18 | Samsung | Galaxy S26 5G | 256 e 512 GB | galaxy-s26.jpg | galaxy-s26-2.jpg |
| 19 | Samsung | Galaxy S26 Ultra 5G | 512 GB | galaxy-s26-ultra.jpg | galaxy-s26-ultra-2.jpg |

Formato: quadrada, fundo branco ou transparente, mínimo 800×800 px. Se chegarem com outro nome, a organização é feita aqui.

**Como entram no site:** salvar em `assets/img/phones/` e incluir o nome em `window.PHONE_LOCAL_PHOTOS` no topo de `assets/js/products.js` (detalhes em `assets/img/phones/README.md`). O site já usa a foto local primeiro e mantém as remotas como reserva. **Fotos de imprensa só entram com a sua confirmação.**

### Mensagem pronta — pedido de fotos (operadora, distribuidor ou fabricante)
> **Assunto:** Solicitação de imagens oficiais de produtos para catálogo B2B — Atlys Consultoria
>
> Olá, [nome],
>
> A Atlys Consultoria está publicando um catálogo de aparelhos para clientes empresariais, com solicitação de proposta pelo site (sem venda online). Para exibir os produtos corretamente, gostaríamos de receber as imagens oficiais e a autorização de uso dos modelos abaixo:
>
> [colar a lista de aparelhos da marca]
>
> De preferência: foto de frente e de costas, fundo branco ou transparente, formato quadrado, a partir de 800×800 px. Se houver um portal de parceiros, kit de imprensa ou diretrizes de uso de marca, pode nos indicar que seguimos as orientações.
>
> As imagens serão usadas somente em atlysconsultoria.com.br, para identificação dos produtos.
>
> Obrigado,
> [nome] — Atlys Consultoria
> (11) 3791-1433 · atendimento@atlysconsultoria.com.br

---

## 2. Depoimentos reais

### Mensagem pronta — WhatsApp para o cliente
> Olá, [nome]! Tudo bem? Aqui é [nome], da Atlys Consultoria.
>
> Estamos atualizando o nosso site e gostaríamos de publicar alguns comentários de clientes. Podemos usar a avaliação que você deixou no Google?
>
> Ficaria assim: "[texto da avaliação]" — [Nome ou iniciais], [Empresa]
>
> Você pode escolher aparecer com o nome completo, só as iniciais ou sem o nome da empresa. Se preferir não participar, sem problema nenhum. Obrigado pela confiança!

Guardar o "sim" do cliente (print da conversa). Enviar para cá: texto exato, forma de identificação autorizada e, se quiser, a nota (estrelas).

---

## 3. Medição de cliques e aviso de cookies (LGPD)
Já está no site e desligado. Para ligar:
1. Criar uma propriedade no Google Analytics 4 (analytics.google.com) para atlysconsultoria.com.br e copiar o ID (formato `G-XXXXXXX`). Quem já usa o Tag Manager pode enviar o `GTM-XXXXXX`.
2. Enviar o ID para cá, ou colar em `assets/js/analytics.js` na linha `const GA4_ID = '';` e publicar.

O que acontece ao ligar: aparece um aviso com "Aceitar" e "Recusar". O Google só é carregado depois do "Aceitar", a recusa fica guardada e o rodapé ganha o link "Preferências de cookies". A política de privacidade já descreve esse funcionamento e o CSP já libera os domínios do Google. Eventos medidos: cliques no WhatsApp (com a origem de cada botão), telefone, e-mail, adicionar ao carrinho, solicitar proposta, envio do checkout, formulários e abertura do chat.

---

## 4. Domínio na Vercel (DNS)
1. Na Vercel: abrir o projeto → **Settings → Domains** → adicionar `atlysconsultoria.com.br` e `www.atlysconsultoria.com.br`. Escolher qual será o principal (recomendado: sem www, pois é o que está no canonical e no sitemap) e deixar o outro redirecionando.
2. A Vercel mostra os registros a criar. Normalmente são:
   - domínio raiz (`@`): registro **A** apontando para o IP indicado pela Vercel (historicamente `76.76.21.21`);
   - `www`: registro **CNAME** apontando para o endereço indicado pela Vercel (historicamente `cname.vercel-dns.com`).
   **Usar sempre os valores exibidos no painel**, pois a Vercel pode mostrar valores específicos do projeto.
3. No painel onde o domínio está registrado (Registro.br, GoDaddy, Hostgator, Cloudflare etc.): em **DNS / Zona DNS**, criar ou editar esses registros e remover registros A/CNAME antigos de `@` e `www` que apontem para outra hospedagem.
4. **E-mail:** não mexer nos registros **MX**, **TXT (SPF/DKIM)** e semelhantes, para não derrubar o atendimento@.
5. Aguardar a propagação (minutos até algumas horas). A Vercel mostra "Valid Configuration" e emite o HTTPS sozinha.
6. Depois de no ar: cadastrar em **Google Search Console** (search.google.com/search-console), verificar o domínio e enviar `https://atlysconsultoria.com.br/sitemap.xml`.
7. Se for usar Cloudflare na frente: deixar os registros como "DNS only" (nuvem cinza) até a Vercel validar.

Referências: vercel.com/docs/domains/set-up-custom-domain · vercel.com/kb/guide/use-domain-vercel-a-records

---

## 5. Checklist de conferência da Atlys
**Dados**
- [ ] Telefone (11) 3791-1433 correto
- [ ] WhatsApp (11) 94145-1956 correto e com alguém respondendo
- [ ] E-mail atendimento@atlysconsultoria.com.br funcionando
- [ ] Endereço R. do Estilo Barroco, 311 – Conj 4 – Chácara Santo Antônio – 04709-010
- [ ] Nota 5,0 e 17 avaliações ainda conferem com o Google

**Autorizações**
- [ ] Todos os clientes da faixa de logos autorizam aparecer
- [ ] Uso das marcas das operadoras (Claro, TIM, Vivo, net2phone, Algar) aprovado
- [ ] Fotos dos aparelhos com autorização (item 1)
- [ ] Depoimentos autorizados (item 2)

**Comercial e jurídico**
- [ ] "Até 24x na fatura da operadora" continua válido
- [ ] Lista dos 22 aparelhos e armazenamentos corresponde ao que a Atlys vende
- [ ] Revisão jurídica de Privacidade e Termos (principalmente com a medição ligada)

**Teste real depois de publicar**
- [ ] Pedido pelo carrinho chega ao WhatsApp, no celular e no computador
- [ ] Formulário de contato e de portabilidade chegam ao WhatsApp
- [ ] Chatbot termina abrindo o WhatsApp
- [ ] Busca de CNPJ e CEP preenchendo os campos no checkout
- [ ] Página de aparelhos: conferir os 22 cards, modelo e cor
- [ ] Link compartilhado no WhatsApp mostra a imagem certa (Home, Portabilidade, Aparelhos)

## Fotos dos aparelhos — situação em 06/12/2026
- Confirmar a foto do **iPhone 17**: a atual pode ser do iPhone 16 branco. Para trocar, substitua `assets/img/phones/ip17.jpg` mantendo o nome.
- Fotos pequenas (abaixo de 300 px, ficam um pouco suaves em telas retina): Galaxy S26 Ultra, Galaxy A17, Galaxy A27, Moto G47, Moto Edge 70 Fusion, iPhone 16. Se conseguir versões maiores (800 px ou mais), substitua com o mesmo nome.
- Opcional: fotos de costas/lateral (`<nome>-2.jpg`) ativam a troca automática de imagem no card.


## Como testar antes de publicar
- **Para mudar telefone, WhatsApp, e-mail ou redes sociais**: edite só `assets/js/site-config.js`. Se quiser que o texto escrito nas páginas (o que o Google lê) também mude, peça a troca nos HTML.
- **Arquivos internos não vão para o ar**: o `.vercelignore` tira da publicação os .md/.txt de documentação, a pasta `tests/` e as imagens brutas.
- **O ideal é testar pelo preview da Vercel** (o link que a Vercel gera a cada envio). É o ambiente igual ao site no ar, com os cabeçalhos de segurança, a busca de CNPJ/CEP e o mapa funcionando.
- Abrir os arquivos direto do computador (duplo clique no `index.html`) também funciona para navegar: todos os links internos, inclusive o seletor PT/EN, apontam para o `index.html` de cada pasta. Mas algumas coisas só funcionam de verdade no site publicado (cabeçalhos de segurança, busca de CNPJ/CEP e mapa do Google).

## O que só a Atlys pode fornecer (atualizado em 07/12/2026, rodada 7)
1. **Autorização do depoimento**: confirmar que o texto pode ser publicado e, se quiser, nome, cargo e empresa do cliente (hoje aparece como "Cliente Atlys").
2. **ID do Google Analytics 4 ou do Tag Manager**: colar em `assets/js/analytics.js` (`GA4_ID` ou `GTM_ID`). O aviso de cookies aparece sozinho depois disso.
3. **Domínio e DNS**: acesso ao registro do domínio atlysconsultoria.com.br para apontar à Vercel.
4. **Confirmação das informações das páginas de serviço**: os textos descrevem os serviços de forma geral, sem números. Vale a Atlys ler e confirmar (por exemplo, se atende fora de São Paulo).
5. **Fotos maiores** (opcional) de S26 Ultra, A17, A27, G47, Edge 70 Fusion e iPhone 16, e foto oficial do iPhone 17 (a atual pode ser do 16 branco).
6. **Mais depoimentos e avaliações reais** (opcional), para ampliar a página Clientes.
7. **Logo em vetor (SVG ou PDF)** (opcional): o logo enviado é PNG; em vetor fica nítido em qualquer tamanho.
8. **Link do perfil no Google e mapa**: o link das avaliações (Perfil da Empresa) e o código de incorporação do mapa. Colar em `assets/js/site-config.js` (`googleReviewsUrl` e `googleMapEmbedUrl`).
9. **Revisão dos 4 artigos do blog e da FAQ**: confirmar prazos e regras de portabilidade e fidelidade como a Atlys explica aos clientes.
10. **Versão em inglês**: home e 11 páginas internas prontas. Aparelhos, simulador, blog e páginas legais seguem só em português; a Atlys pode revisar os textos em inglês antes da publicação.
11. **Foto própria do iPhone 18 Pro Max**: hoje Pro e Pro Max usam a mesma foto Burgundy. Para trocar, salve como `assets/img/phones/ip18-pro-max.jpg`.
12. **Links das redes sociais** (Instagram, LinkedIn, Facebook): colar em `assets/js/site-config.js`, em `social`. Vazio = não aparece.
13. **Confirmar o nome "N.A Locadora"** na faixa de clientes (é o que o logo mostra; antes aparecia como "Cliente Atlys").
14. **Encarregado LGPD (DPO)**: nome e e-mail, para `dpoName` e `dpoEmail` em `assets/js/site-config.js`. Até lá, a Política de Cookies indica o e-mail de atendimento.
15. **Conta de formulário por e-mail** (opcional): Formspree ou Web3Forms, criada pela Atlys com o e-mail que vai receber os contatos.
16. **Planilha de leads** (opcional): planilha Google na conta da Atlys com o script instalado.
17. **Monitoramento** (opcional): conta no UptimeRobot ou Better Stack.
18. **Planos de internet fixa** (rodada 11, 10/12/2026): seção em `internet-fibra.html` (`id="planos-internet"`), sem preços, com TIM, Claro, Vivo e Algar. Conferir os textos dos cards. Para atualizar, edite os cards nessa seção. Os pedidos de viabilidade chegam pelo WhatsApp (ou pelo e-mail/planilha, se configurados).
19. **Planos móveis sem preço no site** (decisão de 08/12/2026, material de uso interno): os cards mostram franquia, bônus, apps e selos, com "Consultar condições" no WhatsApp. Validade TIM até 04/01/2027. Para atualizar, edite os cards na seção `id="planos"` de `telefonia-movel.html`.

## Depois de publicar
- Testar o link no WhatsApp e no LinkedIn para ver a imagem de compartilhamento (se aparecer a antiga, use o Facebook Sharing Debugger para atualizar o cache).
- Enviar o `sitemap.xml` no Google Search Console.


## Bastidores: como ligar (passo a passo)
Tudo abaixo já está no código e fica desligado até alguém preencher `assets/js/site-config.js`. Depois de editar, publique de novo.

**1. Receber os formulários por e-mail**
- Formspree: crie a conta em formspree.io com o e-mail da Atlys, crie um formulário e copie o endereço (`https://formspree.io/f/xxxx`). Cole em `leadEndpoint`.
- Ou Web3Forms: em web3forms.com, gere a chave com o e-mail da Atlys. Use `leadEndpoint: 'https://api.web3forms.com/submit'` e cole a chave em `leadAccessKey`.
- Teste: envie o formulário de contato e confira a caixa de entrada. Se o serviço falhar, o visitante é levado ao WhatsApp.

**2. Planilha de leads (Google Sheets)**
1. Crie uma planilha na conta Google da Atlys.
2. Extensões > Apps Script. Cole o conteúdo de `integracoes/google-apps-script-leads.gs` (está no ZIP e não vai para o ar).
3. Implantar > Nova implantação > App da Web. Executar como "Eu" e acesso "Qualquer pessoa".
4. Copie a URL `/exec` e cole em `sheetEndpoint`. Cada envio vira uma linha com data, serviço, página, origem e UTM.

**3. Perfil do Google**: cole o link do perfil em `googleReviewsUrl`. Ele passa a ser usado nos botões de avaliação e nos dados estruturados da home (`sameAs`). O mapa vai em `googleMapEmbedUrl`.

**4. Monitoramento (site fora do ar)**
- UptimeRobot (uptimerobot.com): New monitor > HTTP(s), URL `https://atlysconsultoria.com.br/health`, intervalo de 5 minutos, alerta para o e-mail da Atlys.
- Ou Better Stack (betterstack.com/uptime): Create monitor > URL `https://atlysconsultoria.com.br/health`, alerta quando ficar indisponível.
- `/health` responde `{"status":"ok"}`, sem cache.

**5. LGPD**: preencha `dpoName` e `dpoEmail`. O contato aparece na Política de Cookies (seção "Encarregado").

**6. Aplicativo (PWA)**: já funciona depois de publicado em https. Em celulares, "Adicionar à tela inicial" usa o ícone da Atlys. Numa reformulação grande do site, troque `VERSAO` no topo do `sw.js` para limpar caches antigos (o HTML já vem sempre da rede).

## Após a rodada 20
- Casos reais de clientes (Douglas): preencher a seção #casos em clientes.html e en/clientes.html e remover o atributo hidden.
- Link do perfil Google e embed do mapa: preencher googleReviewsUrl e googleMapEmbedUrl em assets/js/site-config.js.
- Logo em vetor (SVG/PDF).
