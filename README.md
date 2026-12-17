# Atlys Consultoria

Site institucional da Atlys Consultoria, consultoria em telecom para empresas.

HTML, CSS e JavaScript estáticos, sem etapa de build.

## Estrutura

- `*.html`: páginas em português; `en/`: versão em inglês
- `assets/css`, `assets/js`, `assets/img`, `assets/fonts`
- `assets/js/site-config.js`: contatos e integrações de formulário
- `vercel.json` e `_headers`: cabeçalhos de segurança (CSP) e cache
- `integracoes/`: script do Google Apps Script para a planilha de leads
- `tests/`: testes automatizados (Playwright)

## Rodar localmente

```
python3 -m http.server 8000
```

Os scripts JSON-LD inline têm o hash SHA-256 listado na CSP. Ao alterar um deles, atualize o hash em `vercel.json` e `_headers`.
