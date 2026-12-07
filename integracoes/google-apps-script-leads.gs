/**
 * ATLYS — Planilha de leads do site (Google Apps Script)
 *
 * Como usar (passo a passo completo em PROXIMOS-PASSOS.md):
 * 1. Crie uma planilha no Google Sheets na conta da Atlys.
 * 2. Menu Extensões > Apps Script. Apague o conteúdo e cole este arquivo inteiro.
 * 3. Implantar > Nova implantação > Tipo "App da Web".
 *    Executar como: "Eu" · Quem pode acessar: "Qualquer pessoa".
 * 4. Copie a URL que termina em /exec e cole em assets/js/site-config.js, no campo sheetEndpoint.
 *
 * Cada envio de formulário do site vira uma linha, com data, serviço, página, origem, UTM e os campos.
 */
var ABA = 'Leads';
var COLUNAS = ['data', 'servico', 'pagina', 'idioma', 'origem',
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid',
  'Nome', 'Empresa', 'CNPJ', 'Telefone', 'WhatsApp', 'E-mail', 'Email', 'Mensagem', 'Pedido', 'Assunto'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var dados = {};
    try { dados = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) { dados = {}; }
    var planilha = SpreadsheetApp.getActiveSpreadsheet();
    var aba = planilha.getSheetByName(ABA) || planilha.insertSheet(ABA);
    if (aba.getLastRow() === 0) aba.appendRow(COLUNAS.concat(['outros']));
    var linha = COLUNAS.map(function (c) { return limpar(dados[c]); });
    var outros = {};
    Object.keys(dados).forEach(function (k) { if (COLUNAS.indexOf(k) < 0 && k !== 'website') outros[k] = limpar(dados[k]); });
    linha.push(Object.keys(outros).length ? JSON.stringify(outros) : '');
    aba.appendRow(linha);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

/* Evita que um texto vire fórmula na planilha e limita o tamanho */
function limpar(v) {
  if (v === undefined || v === null) return '';
  var s = String(v).slice(0, 2000);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function doGet() {
  return ContentService.createTextOutput('Atlys leads: ok');
}
