(function() {
  "use strict";
  const BASE = window.ATLYS_BASE || "";
  const MAP = { "—": "-", "–": "-", "“": '"', "”": '"', "‘": "'", "’": "'", "•": "-", "…": "...", "→": "->", " ": " " };
  const enc = (s) => String(s).replace(/[—–“”‘’•…→ ]/g, (c) => MAP[c]).replace(/[^\x20-\xff]/g, "?");
  const esc = (s) => enc(s).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
  const wrap = (t, size, maxW) => {
    const max = Math.max(10, Math.floor(maxW / (size * 0.5)));
    const out = [];
    String(t).split("\n").forEach((par) => {
      let line = "";
      par.split(/\s+/).forEach((w) => {
        if (!w) return;
        if ((line + " " + w).trim().length > max) {
          if (line) out.push(line);
          line = w;
        } else line = (line ? line + " " : "") + w;
      });
      out.push(line);
    });
    return out;
  };
  const bytes = (s) => {
    const a = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i) & 255;
    return a;
  };
  const jpegSize = (b) => {
    let i = 2;
    while (i < b.length) {
      if (b[i] !== 255) {
        i++;
        continue;
      }
      const m = b[i + 1], len = (b[i + 2] << 8) + b[i + 3];
      if (m >= 192 && m <= 195) return { h: (b[i + 5] << 8) + b[i + 6], w: (b[i + 7] << 8) + b[i + 8] };
      i += 2 + len;
    }
    return null;
  };
  async function build(doc) {
    let logo = null;
    try {
      const r = await fetch(BASE + "assets/img/brand/logo-pdf.jpg");
      if (r.ok) {
        const b = new Uint8Array(await r.arrayBuffer());
        const sz = jpegSize(b);
        if (sz) logo = { b, ...sz };
      }
    } catch (e) {
    }
    const W = 595, H = 842, M = 56, TW = W - 2 * M;
    const pages = [];
    let ops = [], y = H - M;
    const newPage = () => {
      if (ops.length) pages.push(ops);
      ops = [];
      y = H - M;
    };
    const text = (t, size, font, color, gap) => {
      wrap(t, size, TW).forEach((l) => {
        if (y < M + 40) {
          newPage();
        }
        ops.push(`BT /${font} ${size} Tf ${color} rg ${M} ${y.toFixed(1)} Td (${esc(l)}) Tj ET`);
        y -= size * 1.45;
      });
      if (gap) y -= gap;
    };
    const NAVY = "0.051 0.169 0.322", INK = "0.075 0.141 0.231", MUTED = "0.36 0.42 0.5", SKY = "0.486 0.753 0.957";
    if (logo) {
      const lw = 150, lh = lw * logo.h / logo.w;
      ops.push(`q ${lw} 0 0 ${lh.toFixed(1)} ${M} ${(y - lh).toFixed(1)} cm /Logo Do Q`);
      y -= lh + 18;
    }
    ops.push(`${SKY} rg ${M} ${y.toFixed(1)} 40 2 re f`);
    y -= 24;
    text(doc.title, 20, "F2", NAVY, 4);
    if (doc.subtitle) text(doc.subtitle, 10, "F1", MUTED, 14);
    (doc.sections || []).forEach((s) => {
      if (y < M + 80) newPage();
      text(s.h, 12, "F2", NAVY, 2);
      (s.lines || []).forEach((l) => text(l, 10.5, "F1", INK, 3));
      y -= 10;
    });
    if (doc.note) {
      if (y < M + 60) newPage();
      ops.push(`0.9 0.93 0.96 rg ${M} ${(y - 4).toFixed(1)} ${TW} 1 re f`);
      y -= 18;
      text(doc.note, 9, "F1", MUTED, 0);
    }
    newPage();
    pages.forEach((p, i) => p.push(`BT /F1 8 Tf ${MUTED} rg ${M} 30 Td (${esc("Atlys Consultoria · atlysconsultoria.com.br · página " + (i + 1) + " de " + pages.length)}) Tj ET`));
    const objs = [];
    const add = (o) => {
      objs.push(o);
      return objs.length;
    };
    const cat = add(null), pgs = add(null), f1 = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>"), f2 = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
    const img = logo ? add({ stream: logo.b, dict: `/Type /XObject /Subtype /Image /Width ${logo.w} /Height ${logo.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode` }) : 0;
    const kids = pages.map((p) => {
      const c = add({ stream: bytes(p.join("\n")), dict: "" });
      return add(`<< /Type /Page /Parent ${pgs} 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 ${f1} 0 R /F2 ${f2} 0 R >>${img ? ` /XObject << /Logo ${img} 0 R >>` : ""} >> /Contents ${c} 0 R >>`);
    });
    objs[cat - 1] = `<< /Type /Catalog /Pages ${pgs} 0 R >>`;
    objs[pgs - 1] = `<< /Type /Pages /Kids [${kids.map((k) => k + " 0 R").join(" ")}] /Count ${kids.length} >>`;
    const parts = [bytes("%PDF-1.4\n%âãÏÓ\n")];
    let off = parts[0].length;
    const xref = [];
    objs.forEach((o, i) => {
      xref.push(off);
      let chunk;
      if (o && o.stream) {
        const head = bytes(`${i + 1} 0 obj
<< ${o.dict} /Length ${o.stream.length} >>
stream
`), tail = bytes("\nendstream\nendobj\n");
        chunk = [head, o.stream, tail];
      } else chunk = [bytes(`${i + 1} 0 obj
${o}
endobj
`)];
      chunk.forEach((c) => {
        parts.push(c);
        off += c.length;
      });
    });
    const xs = off;
    let x = `xref
0 ${objs.length + 1}
0000000000 65535 f 
`;
    xref.forEach((o) => {
      x += String(o).padStart(10, "0") + " 00000 n \n";
    });
    x += `trailer
<< /Size ${objs.length + 1} /Root ${cat} 0 R >>
startxref
${xs}
%%EOF`;
    parts.push(bytes(x));
    return new Blob(parts, { type: "application/pdf" });
  }
  window.ATLYS_PDF = { build, download: async (name, doc) => {
    const blob = await build(doc);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4e3);
    return blob;
  } };
})();
