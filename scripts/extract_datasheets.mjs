import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const CSV_PATH = path.join(__dirname, 'belcom_borrador.csv');
const PRODUCTS_TS_PATH = path.join(ROOT_DIR, 'lib', 'products.ts');
const FICHAS_DIR = path.join(ROOT_DIR, 'public', 'fichas', 'belcom');

const FETCH_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,application/pdf,*/*;q=0.8',
  'Accept-Language': 'es-PE,es;q=0.9,en;q=0.8',
};

// -------------------- Parser RFC-4180 CSV --------------------

function parseCsv(content) {
  const clean = content.replace(/^\uFEFF/, '');
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < clean.length; i += 1) {
    const ch = clean[i];
    const next = clean[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i += 1;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field);
      field = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
      i += 1;
    } else if (ch === '\n' || ch === '\r') {
      row.push(field);
      rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.trim());

  return rows
    .slice(1)
    .filter((r) => r.some((cell) => cell.trim() !== ''))
    .map((r) => {
      const obj = {};
      headers.forEach((h, idx) => {
        obj[h] = (r[idx] ?? '').trim();
      });
      return obj;
    });
}

// -------------------- Utilidades de texto y modelos --------------------

function normalizeText(str = '') {
  return String(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function slugify(str = '') {
  return String(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 70);
}

function extractModelCodes(text = '') {
  const upper = String(text).toUpperCase();
  const codes = new Set();

  const regex = /\b([A-Z]{2,5})\s*[-–]?\s*(\d[A-Z0-9]{2,}(?:-[A-Z0-9]+)?)\b/g;
  let match;
  while ((match = regex.exec(upper)) !== null) {
    const prefix = match[1];
    const suffix = match[2];
    if (
      [
        'DE',
        'EN',
        'EL',
        'LA',
        'UN',
        'NO',
        'SI',
        'CON',
        'POR',
        'PARA',
        'MTS',
        'VOLT',
        'LCD',
        'LED',
        'WIFI',
        'HASTA',
        'ENERO',
      ].includes(prefix) ||
      /^\d+(?:V|W|A|M|CM|MM|MTS|LUX|GHZ|MHZ|AMP)$/i.test(suffix)
    ) {
      continue;
    }
    const compact = `${prefix}${suffix}`.replace(/[^A-Z0-9]/g, '');
    if (compact.length >= 5) {
      codes.add(compact);
      const baseMatch = compact.match(/^([A-Z]{2,5}\d{3,4})/);
      if (baseMatch && baseMatch[1].length >= 5) {
        codes.add(baseMatch[1]);
      }
    }
  }

  return Array.from(codes);
}

function resolveUrl(href, baseUrl) {
  try {
    return new URL(href.replace(/&amp;/g, '&').trim(), baseUrl).toString();
  } catch {
    return null;
  }
}

// -------------------- Extracción de enlaces PDF desde HTML --------------------

function extractPdfCandidates(html, sourceUrl) {
  const candidates = [];
  const seen = new Set();

  // Ignorar header/footer globales si es posible, priorizando el contenido principal del producto
  const mainMatch =
    html.match(/<div[^>]*id=["']product-\d+["'][\s\S]*$/i) ||
    html.match(/<main[\s\S]*?<\/main>/i);
  const scopeHtml = mainMatch ? mainMatch[0] : html;

  // 1. Buscar etiquetas <a> con href a .pdf o con texto de ficha/manual/descargar
  const anchorRegex = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  let match;
  while ((match = anchorRegex.exec(scopeHtml)) !== null) {
    const attrs = match[1];
    const innerText = match[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    const hrefMatch = attrs.match(/href\s*=\s*["']([^"']+)["']/i);
    if (!hrefMatch) continue;

    const resolved = resolveUrl(hrefMatch[1], sourceUrl);
    if (!resolved || seen.has(resolved)) continue;

    const lowerUrl = resolved.toLowerCase();
    const lowerText = normalizeText(innerText);
    const lowerAttrs = attrs.toLowerCase();

    const isDirectPdf = /\.pdf(?:$|[?#])/i.test(lowerUrl);
    const hasDocKeyword =
      /ficha|manual|esquema|datasheet|especific|descargar|diagrama|pdf/i.test(
        `${lowerText} ${lowerAttrs} ${lowerUrl}`
      );

    // Descartar enlaces genéricos del sitio (políticas, catálogos globales no del producto, etc.)
    if (/politica|privacidad|terminos|reclamaciones/i.test(lowerUrl)) continue;

    if (isDirectPdf || (hasDocKeyword && /drive\.google\.com|wp-content\/uploads/i.test(lowerUrl))) {
      seen.add(resolved);
      let score = 0;
      if (isDirectPdf) score += 50;
      if (/ficha/i.test(`${lowerText} ${lowerUrl}`)) score += 40;
      if (/manual/i.test(`${lowerText} ${lowerUrl}`)) score += 30;
      if (/esquema|diagrama/i.test(`${lowerText} ${lowerUrl}`)) score += 20;
      if (/descargar/i.test(lowerText)) score += 15;
      if (/wp-content\/uploads/i.test(lowerUrl)) score += 10;

      candidates.push({ url: resolved, text: innerText, score });
    }
  }

  // 2. Fallback: cualquier URL directa a .pdf embebida en atributos (data-url, iframe, etc.) dentro del producto
  const rawPdfRegex = /https?:\/\/[^\s"'<>]+\.pdf(?:\?[^\s"'<>]*)?/gi;
  let rawMatch;
  while ((rawMatch = rawPdfRegex.exec(scopeHtml)) !== null) {
    const resolved = rawMatch[0].replace(/&amp;/g, '&');
    if (seen.has(resolved)) continue;
    if (/politica|privacidad|terminos|reclamaciones/i.test(resolved)) continue;
    seen.add(resolved);
    candidates.push({ url: resolved, text: '', score: 35 });
  }

  candidates.sort((a, b) => b.score - a.score);
  return candidates;
}

function toDirectDownloadUrl(url) {
  // Convertir enlace de Google Drive /file/d/ID/view a descarga directa si existiera
  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/i);
  if (driveMatch) {
    return `https://drive.google.com/uc?export=download&id=${driveMatch[1]}`;
  }
  return url;
}

async function downloadPdf(pdfUrl, slug) {
  fs.mkdirSync(FICHAS_DIR, { recursive: true });
  const targetPath = path.join(FICHAS_DIR, `${slug}.pdf`);
  const publicPath = `/fichas/belcom/${slug}.pdf`;

  if (fs.existsSync(targetPath) && fs.statSync(targetPath).size > 500) {
    return { ok: true, cached: true, localPath: publicPath };
  }

  try {
    const directUrl = toDirectDownloadUrl(pdfUrl);
    const res = await fetch(directUrl, { headers: FETCH_HEADERS, redirect: 'follow' });
    if (!res.ok) {
      return { ok: false, error: `HTTP ${res.status}` };
    }

    const arrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const headerStr = buffer.subarray(0, 8).toString('ascii');
    const contentType = (res.headers.get('content-type') || '').toLowerCase();

    const isPdf = headerStr.includes('%PDF') || contentType.includes('application/pdf');
    if (!isPdf || buffer.length < 200) {
      return {
        ok: false,
        error: `No es un PDF válido (content-type: ${contentType || 'desconocido'}, bytes: ${buffer.length})`,
      };
    }

    fs.writeFileSync(targetPath, buffer);
    return { ok: true, cached: false, localPath: publicPath };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

// -------------------- Emparejamiento con lib/products.ts --------------------

function parseProductsFromTs(tsContent) {
  const list = [];
  const blockRegex = /\{[^{}]*id:\s*(\d+)[\s\S]*?\}/g;
  let match;
  while ((match = blockRegex.exec(tsContent)) !== null) {
    const id = Number.parseInt(match[1], 10);
    const block = match[0];
    const nameMatch = block.match(/name:\s*(['"`])([\s\S]*?)\1/);
    const brandMatch = block.match(/brand:\s*(['"`])([\s\S]*?)\1/);
    const catMatch = block.match(/category:\s*(['"`])([\s\S]*?)\1/);
    const imgMatch = block.match(/image:\s*(['"`])([\s\S]*?)\1/);

    if (nameMatch && brandMatch) {
      const name = nameMatch[2];
      list.push({
        id,
        name,
        brand: brandMatch[2],
        category: catMatch?.[2] || '',
        image: imgMatch?.[2] || '',
        normName: normalizeText(name),
        slug: slugify(name),
        codes: extractModelCodes(name),
      });
    }
  }
  return list;
}

function getRoleFlags(normName) {
  const isMonitor = /\bmonitor\b/.test(normName) && !/\bkit\b|\bvideo\s*portero\b|\bvideoportero\b/.test(normName);
  const isKitOrVideoPortero = /\bkit\b|\bvideo\s*portero\b|\bvideoportero\b/.test(normName);
  const isMaster = /\bmaster\b/.test(normName);
  const isAdicional = /\badicional\b/.test(normName);
  const isFuente = /\bfuente\b/.test(normName);
  const isPortero = /\bportero\b/.test(normName) && !isKitOrVideoPortero;
  const isCerradura = /\bcerradura\b/.test(normName);
  return {
    isMonitor,
    isKitOrVideoPortero,
    isMaster,
    isAdicional,
    isFuente,
    isPortero,
    isCerradura,
  };
}

function scoreMatch(localProduct, csvEntry) {
  const localCodes = localProduct.codes;
  const csvCodes = csvEntry.codes;

  const exactSlugMatch = localProduct.slug === csvEntry.slug;
  const exactNameMatch = localProduct.normName === csvEntry.normName;
  const imageSlugMatch =
    localProduct.image && localProduct.image.includes(`/${csvEntry.slug}.`);

  const sharedCodes = localCodes.filter((c) => csvCodes.includes(c));
  const hasCodeMatch = sharedCodes.length > 0;
  const hasNameInclusion =
    localProduct.normName.length >= 10 &&
    (localProduct.normName.includes(csvEntry.normName) ||
      csvEntry.normName.includes(localProduct.normName));

  if (!exactSlugMatch && !exactNameMatch && !imageSlugMatch && !hasCodeMatch && !hasNameInclusion) {
    return 0;
  }

  let score = 0;
  if (exactSlugMatch) score += 120;
  if (exactNameMatch) score += 120;
  if (imageSlugMatch) score += 110;
  if (hasCodeMatch) score += 80 + sharedCodes.length * 10;
  if (hasNameInclusion) score += 45;

  // Afinar por tipo de equipo (evita cruzar Monitor vs Kit Videoportero del mismo código)
  const lf = getRoleFlags(localProduct.normName);
  const cf = getRoleFlags(csvEntry.normName);

  if (lf.isMonitor && cf.isMonitor) score += 35;
  if (lf.isKitOrVideoPortero && cf.isKitOrVideoPortero) score += 35;
  if ((lf.isMonitor && cf.isKitOrVideoPortero) || (lf.isKitOrVideoPortero && cf.isMonitor)) {
    score -= 30;
  }
  if (lf.isMaster && cf.isMaster) score += 25;
  if (lf.isAdicional && cf.isAdicional) score += 25;
  if (lf.isFuente && cf.isFuente) score += 25;
  if (lf.isPortero && cf.isPortero) score += 20;
  if (lf.isCerradura && cf.isCerradura) score += 20;

  if (localProduct.category && csvEntry.category && localProduct.category === csvEntry.category) {
    score += 15;
  }

  return Math.max(score, 0);
}

function updateProductsTsWithDatasheets(tsContent, datasheetByProductId) {
  let updated = tsContent;

  // Asegurar campo datasheet?: string; en la interfaz Product
  if (!/datasheet\?:\s*string;/.test(updated)) {
    updated = updated.replace(
      /(specs\?:\s*string\[\];\s*\n)(\})/,
      '$1  datasheet?: string;\n$2'
    );
  }

  let linkedCount = 0;
  for (const [idStr, datasheetPath] of Object.entries(datasheetByProductId)) {
    const id = Number(idStr);
    const blockRegex = new RegExp(`(\\{[^{}]*id:\\s*${id},[\\s\\S]*?\\n  \\})`, 'm');
    const match = updated.match(blockRegex);
    if (!match) continue;

    const originalBlock = match[1];
    let newBlock;

    if (/datasheet:\s*['"`]/.test(originalBlock)) {
      newBlock = originalBlock.replace(
        /datasheet:\s*['"`][^'"`]*['"`]/,
        `datasheet: '${datasheetPath}'`
      );
    } else if (/specs:\s*\[[\s\S]*?\]/.test(originalBlock)) {
      newBlock = originalBlock.replace(
        /(specs:\s*\[[\s\S]*?\])/,
        `$1,\n    datasheet: '${datasheetPath}'`
      );
    } else {
      newBlock = originalBlock.replace(
        /(\n  \})$/,
        `,\n    datasheet: '${datasheetPath}'$1`
      );
    }

    if (newBlock !== originalBlock) {
      updated = updated.replace(originalBlock, newBlock);
    }
    linkedCount += 1;
  }

  return { updated, linkedCount };
}

// -------------------- Ejecución principal --------------------

async function main() {
  console.log('=== Extractor de Fichas Técnicas PDF (BELCOM Perú) ===');

  const csvRows = parseCsv(fs.readFileSync(CSV_PATH, 'utf8')).filter(
    (r) => r.source_url && r.name
  );
  console.log(`Productos en CSV con source_url: ${csvRows.length}`);

  const downloadedEntries = [];
  const noPdfPages = [];
  const failedDownloads = [];
  const usedSlugs = new Set();

  const CONCURRENCY = 5;
  for (let i = 0; i < csvRows.length; i += CONCURRENCY) {
    const batch = csvRows.slice(i, i + CONCURRENCY);
    await Promise.all(
      batch.map(async (row) => {
        try {
          const res = await fetch(row.source_url, { headers: FETCH_HEADERS });
          if (!res.ok) {
            noPdfPages.push({ name: row.name, reason: `HTTP ${res.status}` });
            return;
          }
          const html = await res.text();
          const candidates = extractPdfCandidates(html, row.source_url);
          if (candidates.length === 0) {
            noPdfPages.push({ name: row.name, reason: 'Sin enlace PDF en página' });
            return;
          }

          let baseSlug = slugify(row.name) || 'ficha-belcom';
          let slug = baseSlug;
          let counter = 2;
          while (usedSlugs.has(slug)) {
            slug = `${baseSlug}-${counter}`;
            counter += 1;
          }
          usedSlugs.add(slug);

          // Probar los candidatos en orden de prioridad hasta descargar un PDF válido
          let success = null;
          let lastError = '';
          for (const cand of candidates) {
            const dl = await downloadPdf(cand.url, slug);
            if (dl.ok) {
              success = { ...dl, pdfUrl: cand.url };
              break;
            }
            lastError = dl.error;
          }

          if (success) {
            console.log(
              `[PDF ${success.cached ? 'caché' : 'descargado'}] ${row.name} -> ${success.localPath}`
            );
            downloadedEntries.push({
              name: row.name,
              category: row.category,
              normName: normalizeText(row.name),
              slug,
              codes: extractModelCodes(row.name),
              localPath: success.localPath,
              pdfUrl: success.pdfUrl,
            });
          } else {
            failedDownloads.push({
              name: row.name,
              url: candidates[0].url,
              error: lastError,
            });
            console.warn(`[PDF FALLÓ] ${row.name}: ${lastError}`);
          }
        } catch (err) {
          failedDownloads.push({
            name: row.name,
            url: row.source_url,
            error: err.message,
          });
          console.warn(`[Error página] ${row.name}: ${err.message}`);
        }
      })
    );
  }

  // Relacionar cada producto BELCOM en lib/products.ts con su mejor PDF descargado
  const tsContent = fs.readFileSync(PRODUCTS_TS_PATH, 'utf8');
  const allProducts = parseProductsFromTs(tsContent);
  const belcomProducts = allProducts.filter((p) => p.brand.toUpperCase() === 'BELCOM');

  const datasheetByProductId = {};
  const matchedSummary = [];

  for (const prod of belcomProducts) {
    let bestEntry = null;
    let bestScore = 0;

    for (const entry of downloadedEntries) {
      const s = scoreMatch(prod, entry);
      if (s > bestScore) {
        bestScore = s;
        bestEntry = entry;
      }
    }

    if (bestEntry && bestScore >= 50) {
      datasheetByProductId[prod.id] = bestEntry.localPath;
      matchedSummary.push(
        `  - #${prod.id} ${prod.name} -> ${bestEntry.localPath} (score ${bestScore})`
      );
    }
  }

  const { updated, linkedCount } = updateProductsTsWithDatasheets(
    tsContent,
    datasheetByProductId
  );
  fs.writeFileSync(PRODUCTS_TS_PATH, updated, 'utf8');

  console.log('\n=== RESUMEN DE FICHAS TÉCNICAS ===');
  console.log(`Páginas de producto revisadas: ${csvRows.length}`);
  console.log(`PDFs descargados en public/fichas/belcom/: ${downloadedEntries.length}`);
  console.log(`Páginas sin PDF en belcomperu.com: ${noPdfPages.length}`);
  console.log(`Descargas fallidas: ${failedDownloads.length}`);
  console.log(`Productos BELCOM enlazados en lib/products.ts: ${linkedCount} de ${belcomProducts.length}`);

  if (matchedSummary.length > 0) {
    console.log('\nDetalle de productos enlazados:');
    matchedSummary.forEach((line) => console.log(line));
  }
  if (failedDownloads.length > 0) {
    console.log('\nDescargas fallidas:');
    failedDownloads.forEach((f) => console.log(`  - ${f.name}: ${f.error} (${f.url})`));
  }
}

main().catch((err) => {
  console.error('Error fatal en extracción de fichas:', err.message);
  process.exit(1);
});
