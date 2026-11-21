import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const PRODUCTS_TS_PATH = path.join(ROOT_DIR, 'lib', 'products.ts');
const OUTPUT_CSV_PATH = path.join(__dirname, 'belcom_borrador.csv');

const BASE_URL = 'https://www.belcomperu.com';
const WC_STORE_API = `${BASE_URL}/wp-json/wc/store/v1/products`;
const SHOP_BASE_URL = `${BASE_URL}/tienda/`;

const FETCH_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  Accept: 'application/json, text/html;q=0.9, */*;q=0.8',
  'Accept-Language': 'es-PE,es;q=0.9,en;q=0.8',
};

// -------------------- Utilidades de texto y HTML --------------------

function decodeHtmlEntities(str = '') {
  const named = {
    '&amp;': '&',
    '&lt;': '<',
    '&gt;': '>',
    '&quot;': '"',
    '&#34;': '"',
    '&#039;': "'",
    '&#39;': "'",
    '&apos;': "'",
    '&nbsp;': ' ',
    '&ndash;': '–',
    '&mdash;': '—',
    '&ldquo;': '"',
    '&rdquo;': '"',
    '&lsquo;': "'",
    '&rsquo;': "'",
    '&bull;': '•',
    '&deg;': '°',
    '&times;': 'x',
    '&aacute;': 'á',
    '&eacute;': 'é',
    '&iacute;': 'í',
    '&oacute;': 'ó',
    '&uacute;': 'ú',
    '&ntilde;': 'ñ',
    '&Aacute;': 'Á',
    '&Eacute;': 'É',
    '&Iacute;': 'Í',
    '&Oacute;': 'Ó',
    '&Uacute;': 'Ú',
    '&Ntilde;': 'Ñ',
    '&uuml;': 'ü',
    '&Uuml;': 'Ü',
  };

  return String(str)
    .replace(/&[a-zA-Z]+;|&#\d+;|&#x[0-9a-fA-F]+;/g, (entity) => {
      if (named[entity]) return named[entity];
      if (entity.startsWith('&#x') || entity.startsWith('&#X')) {
        const code = Number.parseInt(entity.slice(3, -1), 16);
        return Number.isFinite(code) ? String.fromCodePoint(code) : entity;
      }
      if (entity.startsWith('&#')) {
        const code = Number.parseInt(entity.slice(2, -1), 10);
        return Number.isFinite(code) ? String.fromCodePoint(code) : entity;
      }
      return entity;
    });
}

function stripHtml(html = '') {
  return decodeHtmlEntities(
    String(html)
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|li|tr|h[1-6])>/gi, '\n')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\r/g, '')
    .split('\n')
    .map((line) => line.replace(/\s+/g, ' ').trim())
    .filter(Boolean)
    .join(' ');
}

function extractSpecsFromHtml(html = '') {
  const specs = [];
  const noisePatterns = [
    /manual\s+t[eé]cnico/i,
    /^esquema\s+\d+$/i,
    /^videos?\s+de/i,
    /^conexiones\s+y\s+funcionamiento$/i,
    /^programaci[oó]n\s+con\s+/i,
    /^instalaci[oó]n\s+y\s+configuraci[oó]n$/i,
  ];
  const isNoise = (text) => noisePatterns.some((re) => re.test(text));

  const liRegex = /<li[^>]*>([\s\S]*?)<\/li>/gi;
  let match;
  while ((match = liRegex.exec(String(html))) !== null) {
    const clean = stripHtml(match[1]).replace(/^[•\-–—*]+\s*/, '').trim();
    if (clean && clean.length >= 2 && !isNoise(clean)) {
      specs.push(clean);
    }
  }

  // Fallback si no hay <li>: separar líneas cortas con viñetas o saltos <br>/<p>
  if (specs.length === 0 && html) {
    const lines = decodeHtmlEntities(
      String(html)
        .replace(/<script[\s\S]*?<\/script>/gi, ' ')
        .replace(/<style[\s\S]*?<\/style>/gi, ' ')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<\/(p|div|tr)>/gi, '\n')
        .replace(/<[^>]+>/g, ' ')
    )
      .split('\n')
      .map((l) => l.replace(/\s+/g, ' ').replace(/^[•\-–—*✔✓▪]+\s*/, '').trim())
      .filter((l) => l.length >= 3 && l.length <= 160 && !isNoise(l));

    if (lines.length >= 2) {
      specs.push(...lines);
    }
  }

  // Eliminar duplicados manteniendo el orden
  return Array.from(new Set(specs));
}

function normalizeText(str = '') {
  return decodeHtmlEntities(String(str))
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function extractModelCodes(text = '') {
  const upper = decodeHtmlEntities(String(text)).toUpperCase();
  const codes = new Set();

  // Códigos típicos BELCOM: PE-7853, PE-7846-SD, BPD-202, BIDP-205, BCE-1821, BDD-2L3M, etc.
  const regex = /\b([A-Z]{2,5})\s*[-–]?\s*(\d[A-Z0-9]{2,}(?:-[A-Z0-9]+)?)\b/g;
  let match;
  while ((match = regex.exec(upper)) !== null) {
    const prefix = match[1];
    const suffix = match[2];
    // Descartar unidades o palabras genéricas
    if (
      ['DE', 'EN', 'EL', 'LA', 'UN', 'NO', 'SI', 'CON', 'POR', 'PARA', 'MTS', 'VOLT', 'LCD', 'LED', 'WIFI', 'HASTA', 'ENERO'].includes(prefix) ||
      /^\d+(?:V|W|A|M|CM|MM|MTS|LUX|GHZ|MHZ|AMP)$/i.test(suffix)
    ) {
      continue;
    }
    const compact = `${prefix}${suffix}`.replace(/[^A-Z0-9]/g, '');
    if (compact.length >= 5) {
      codes.add(compact);
      // También agregar la base numérica sin sufijo secundario (ej. PE7846SD -> PE7846)
      const baseMatch = compact.match(/^([A-Z]{2,5}\d{3,4})/);
      if (baseMatch && baseMatch[1].length >= 5) {
        codes.add(baseMatch[1]);
      }
    }
  }

  return Array.from(codes);
}

function mapCategoryName(rawCategories = [], fallbackContext = '') {
  const names = rawCategories
    .map((c) => decodeHtmlEntities(typeof c === 'string' ? c : c?.name || '').trim())
    .filter(Boolean);

  // Priorizar subcategorías específicas sobre categorías padre genéricas
  const genericPatterns = [
    /^belcom$/i,
    /^productos?$/i,
    /^tienda$/i,
    /^sin categor[ií]a$/i,
    /^uncategorized$/i,
    /^intercomunicadores$/i,
    /^videoporteros$/i,
  ];

  const specific = names.filter((n) => !genericPatterns.some((re) => re.test(n)));
  const candidates = specific.length > 0 ? specific : names;

  const checkExact = (norm) => {
    if (norm.includes('casa') && norm.includes('video')) return 'Linea Casa-Video';
    if (norm.includes('casa') && norm.includes('audio')) return 'Linea Casa-Audio';
    if (norm.includes('edificio') && norm.includes('video')) return 'Linea Edificio-Video';
    if (norm.includes('edificio') && norm.includes('audio')) return 'Linea Edificio-Audio';
    if (norm.includes('portero para edificio')) return 'Linea Edificio-Audio';
    if (norm.includes('oficina')) return 'Línea Oficina';
    if (norm.includes('hotel')) return 'Línea Hotelería';
    if (norm.includes('conserjer')) return 'Conserjería';
    if (norm.includes('accesorio') || norm.includes('cerradura') || norm.includes('fuente')) {
      return 'Accesorios';
    }
    return null;
  };

  for (const cand of candidates) {
    const mapped = checkExact(normalizeText(cand));
    if (mapped) return mapped;
  }

  const combinedMapped = checkExact(normalizeText(candidates.join(' ')));
  if (combinedMapped) return combinedMapped;

  // Si en WooCommerce vino "Sin categoría", inferir desde nombre/descripción si es claro (ej. Central Hotelera)
  if (specific.length === 0 && fallbackContext) {
    const fromContext = checkExact(normalizeText(fallbackContext));
    if (fromContext) return fromContext;
  }

  return candidates.length > 0 ? candidates[candidates.length - 1] : 'Sin categoría';
}

function formatPriceFromStoreApi(prices) {
  if (!prices) return 'Consultar';
  const raw = prices.price ?? prices.sale_price ?? prices.regular_price;
  if (raw === undefined || raw === null || raw === '') return 'Consultar';
  const numericRaw = Number(raw);
  if (!Number.isFinite(numericRaw) || numericRaw <= 0) return 'Consultar';

  const minorUnit = Number.isFinite(Number(prices.currency_minor_unit))
    ? Number(prices.currency_minor_unit)
    : 2;
  const amount = numericRaw / 10 ** minorUnit;
  const symbol = decodeHtmlEntities(prices.currency_symbol || 'S/').trim() || 'S/';
  const formatted = amount % 1 === 0 ? amount.toFixed(0) : amount.toFixed(2);
  return `${symbol} ${formatted}`;
}

function formatPriceFromText(text = '') {
  const clean = decodeHtmlEntities(String(text)).replace(/\s+/g, ' ').trim();
  const match = clean.match(/(?:S\/\.?|PEN)\s*([\d.,]+)/i);
  if (!match) return 'Consultar';
  const rawNum = match[1].replace(/,/g, '');
  const num = Number.parseFloat(rawNum);
  if (!Number.isFinite(num) || num <= 0) return 'Consultar';
  return `S/ ${num % 1 === 0 ? num.toFixed(0) : num.toFixed(2)}`;
}

// -------------------- Lectura de productos existentes en lib/products.ts --------------------

function loadExistingBelcomProducts() {
  const content = fs.readFileSync(PRODUCTS_TS_PATH, 'utf8');
  const existing = [];

  // Extraer bloques { ... } dentro del array products
  const blockRegex = /\{[^{}]*id:\s*\d+[\s\S]*?\}/g;
  let match;
  while ((match = blockRegex.exec(content)) !== null) {
    const block = match[0];
    const brandMatch = block.match(/brand:\s*['"]([^'"]+)['"]/);
    const nameMatch = block.match(/name:\s*['"]([^'"]+)['"]/);
    if (brandMatch && nameMatch && brandMatch[1].toUpperCase() === 'BELCOM') {
      existing.push({
        name: nameMatch[1],
        normalizedName: normalizeText(nameMatch[1]),
        modelCodes: extractModelCodes(nameMatch[1]),
      });
    }
  }

  return existing;
}

function checkAlreadyExists(productName, existingBelcom) {
  const normName = normalizeText(productName);
  const codes = extractModelCodes(productName);

  for (const item of existingBelcom) {
    if (item.normalizedName === normName) return true;
    if (
      item.normalizedName.length >= 8 &&
      (normName.includes(item.normalizedName) || item.normalizedName.includes(normName))
    ) {
      return true;
    }
    if (codes.length > 0 && item.modelCodes.length > 0) {
      for (const code of codes) {
        if (item.modelCodes.includes(code)) {
          return true;
        }
      }
    }
  }

  return false;
}

// -------------------- Método 1: WooCommerce Store API --------------------

async function fetchViaStoreApi() {
  const allProducts = [];
  const seenIds = new Set();
  let page = 1;

  while (true) {
    const url = `${WC_STORE_API}?per_page=100&page=${page}`;
    console.log(`[Store API] Consultando página ${page}: ${url}`);

    let res;
    try {
      res = await fetch(url, { headers: FETCH_HEADERS });
    } catch (err) {
      console.warn(`[Store API] Error de red en página ${page}: ${err.message}`);
      return { ok: false, blockedReason: err.message, items: [] };
    }

    const contentType = res.headers.get('content-type') || '';
    if (!res.ok) {
      const bodyPreview = (await res.text()).slice(0, 300);
      console.warn(`[Store API] HTTP ${res.status} en página ${page}.`);
      if (
        res.status === 403 &&
        /cloudflare|turnstile|captcha|just a moment|attention required/i.test(bodyPreview)
      ) {
        return { ok: false, blockedReason: 'ANTI_BOT_CHALLENGE', items: [] };
      }
      // Si ya obtuvimos páginas previas y esta da 400 (page out of bounds), terminamos ok
      if (page > 1 && res.status === 400) {
        break;
      }
      return { ok: false, blockedReason: `HTTP ${res.status}`, items: [] };
    }

    if (!contentType.includes('application/json')) {
      console.warn(`[Store API] Respuesta no JSON (${contentType}).`);
      return { ok: false, blockedReason: 'NON_JSON_RESPONSE', items: [] };
    }

    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) {
      break;
    }

    let addedThisPage = 0;
    for (const item of data) {
      if (item?.id && seenIds.has(item.id)) continue;
      if (item?.id) seenIds.add(item.id);
      allProducts.push(item);
      addedThisPage += 1;
    }

    const totalPagesHeader = Number(res.headers.get('x-wp-totalpages') || 0);
    console.log(
      `[Store API] Página ${page}: ${addedThisPage} productos recibidos (acumulado: ${allProducts.length}${
        totalPagesHeader ? ` / páginas totales: ${totalPagesHeader}` : ''
      }).`
    );

    if (addedThisPage === 0) break;
    if (totalPagesHeader && page >= totalPagesHeader) break;
    if (data.length < 100 && !totalPagesHeader) break;

    page += 1;
  }

  if (allProducts.length === 0) {
    return { ok: false, blockedReason: 'EMPTY_API', items: [] };
  }

  const normalized = allProducts.map((p) => {
    const name = stripHtml(p.name || '').replace(/\s+/g, ' ').trim();
    const shortDescClean = stripHtml(p.short_description || '');
    const fullDescClean = stripHtml(p.description || '');
    const description = shortDescClean || fullDescClean || '';
    const category = mapCategoryName(p.categories || [], `${name} ${description}`);
    const price = formatPriceFromStoreApi(p.prices);

    const specsFromShort = extractSpecsFromHtml(p.short_description || '');
    const specsFromDesc = extractSpecsFromHtml(p.description || '');
    const specsFromAttrs = Array.isArray(p.attributes)
      ? p.attributes
          .map((attr) => {
            const attrName = decodeHtmlEntities(attr?.name || '').trim();
            const terms = Array.isArray(attr?.terms)
              ? attr.terms.map((t) => decodeHtmlEntities(t?.name || '').trim()).filter(Boolean)
              : [];
            return attrName && terms.length > 0 ? `${attrName}: ${terms.join(', ')}` : '';
          })
          .filter(Boolean)
      : [];

    const specs = Array.from(
      new Set([...specsFromShort, ...specsFromDesc, ...specsFromAttrs])
    );

    const imageUrl =
      (Array.isArray(p.images) && p.images[0]?.src) ||
      (Array.isArray(p.images) && p.images[0]?.thumbnail) ||
      '';

    return {
      name,
      brand: 'BELCOM',
      category,
      price_belcom: price,
      mi_precio: price,
      description,
      specs: specs.join(' | '),
      image_url: imageUrl,
      source_url: p.permalink || '',
    };
  });

  return { ok: true, items: normalized };
}

// -------------------- Método 2: Fallback HTML scraping --------------------

async function fetchHtml(url) {
  const res = await fetch(url, {
    headers: {
      ...FETCH_HEADERS,
      Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    },
  });
  const text = await res.text();
  if (
    res.status === 403 &&
    /cloudflare|turnstile|captcha|just a moment|attention required/i.test(text)
  ) {
    throw new Error('ANTI_BOT_CHALLENGE');
  }
  return { status: res.status, ok: res.ok, html: text };
}

function extractProductLinksFromShopHtml(html) {
  const links = new Set();
  const regex =
    /href=["'](https?:\/\/(?:www\.)?belcomperu\.com\/producto\/[^"'#?]+\/?)["']/gi;
  let match;
  while ((match = regex.exec(html)) !== null) {
    links.add(match[1]);
  }
  return Array.from(links);
}

function parseProductPageHtml(html, sourceUrl) {
  // Título
  const titleMatch =
    html.match(/<h1[^>]*class=["'][^"']*product_title[^"']*["'][^>]*>([\s\S]*?)<\/h1>/i) ||
    html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const name = stripHtml(titleMatch?.[1] || '');

  // Categorías desde posted_in o breadcrumbs
  const catMatches = [];
  const postedInMatch = html.match(/class=["'][^"']*posted_in[^"']*["'][^>]*>([\s\S]*?)<\/span>/i);
  if (postedInMatch) {
    const aRegex = /<a[^>]*>([\s\S]*?)<\/a>/gi;
    let m;
    while ((m = aRegex.exec(postedInMatch[1])) !== null) {
      catMatches.push(stripHtml(m[1]));
    }
  }
  const category = mapCategoryName(catMatches);

  // Precio
  const priceBlockMatch =
    html.match(/<p[^>]*class=["'][^"']*price[^"']*["'][^>]*>([\s\S]*?)<\/p>/i) ||
    html.match(/<span[^>]*class=["'][^"']*woocommerce-Price-amount[^"']*["'][^>]*>([\s\S]*?)<\/span>/i);
  const price = formatPriceFromText(stripHtml(priceBlockMatch?.[1] || ''));

  // Descripción corta y larga
  const shortDescMatch = html.match(
    /<div[^>]*class=["'][^"']*woocommerce-product-details__short-description[^"']*["'][^>]*>([\s\S]*?)<\/div>/i
  );
  const tabDescMatch = html.match(
    /<div[^>]*id=["']tab-description["'][^>]*>([\s\S]*?)<\/div>/i
  );

  const shortHtml = shortDescMatch?.[1] || '';
  const tabHtml = tabDescMatch?.[1] || '';
  const description = stripHtml(shortHtml) || stripHtml(tabHtml) || '';
  const specs = Array.from(
    new Set([...extractSpecsFromHtml(shortHtml), ...extractSpecsFromHtml(tabHtml)])
  );

  // Imagen principal (og:image o imagen WooCommerce)
  const ogImgMatch = html.match(
    /<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["']/i
  );
  const wcImgMatch = html.match(
    /class=["'][^"']*wp-post-image[^"']*["'][^>]*src=["']([^"']+)["']/i
  );
  const imageUrl = ogImgMatch?.[1] || wcImgMatch?.[1] || '';

  return {
    name,
    brand: 'BELCOM',
    category,
    price_belcom: price,
    mi_precio: price,
    description,
    specs: specs.join(' | '),
    image_url: imageUrl,
    source_url: sourceUrl,
  };
}

async function fetchViaHtmlFallback() {
  console.log('[Fallback HTML] Iniciando recorrido de páginas de /tienda/...');
  const productLinks = new Set();
  let page = 1;

  while (true) {
    const pageUrl = page === 1 ? SHOP_BASE_URL : `${SHOP_BASE_URL}page/${page}/`;
    console.log(`[Fallback HTML] Leyendo listado página ${page}: ${pageUrl}`);

    const { status, ok, html } = await fetchHtml(pageUrl);
    if (!ok || status === 404) {
      break;
    }

    const found = extractProductLinksFromShopHtml(html);
    let added = 0;
    for (const link of found) {
      if (!productLinks.has(link)) {
        productLinks.add(link);
        added += 1;
      }
    }

    console.log(
      `[Fallback HTML] Página ${page}: ${added} enlaces nuevos (total: ${productLinks.size}).`
    );

    if (added === 0) break;
    page += 1;
    if (page > 50) break;
  }

  const urls = Array.from(productLinks);
  const items = [];
  const CONCURRENCY = 5;

  for (let i = 0; i < urls.length; i += CONCURRENCY) {
    const batch = urls.slice(i, i + CONCURRENCY);
    const results = await Promise.all(
      batch.map(async (url) => {
        try {
          const { ok, html } = await fetchHtml(url);
          if (!ok) return null;
          return parseProductPageHtml(html, url);
        } catch (err) {
          console.warn(`[Fallback HTML] Error en ${url}: ${err.message}`);
          return null;
        }
      })
    );
    for (const item of results) {
      if (item && item.name) items.push(item);
    }
    console.log(`[Fallback HTML] Procesados ${Math.min(i + CONCURRENCY, urls.length)}/${urls.length}`);
  }

  return items;
}

// -------------------- Escritura CSV (UTF-8 con BOM) --------------------

function escapeCsvCell(value) {
  const str = String(value ?? '').replace(/\r?\n/g, ' ').trim();
  if (/[",;\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function writeCsv(rows, outputPath) {
  const headers = [
    'name',
    'brand',
    'category',
    'price_belcom',
    'mi_precio',
    'description',
    'specs',
    'image_url',
    'source_url',
    'ya_existe_en_mi_web',
  ];

  const lines = [headers.join(',')];
  for (const row of rows) {
    lines.push(headers.map((h) => escapeCsvCell(row[h])).join(','));
  }

  // UTF-8 con BOM (\uFEFF) para correcta apertura en Excel
  fs.writeFileSync(outputPath, '\uFEFF' + lines.join('\r\n'), 'utf8');
}

// -------------------- Ejecución principal --------------------

async function main() {
  console.log('=== Extractor de Catálogo BELCOM Perú ===');
  const existingBelcom = loadExistingBelcomProducts();
  console.log(`Productos BELCOM actualmente en lib/products.ts: ${existingBelcom.length}`);

  let extracted = [];
  let methodUsed = 'WooCommerce Store API';

  const apiResult = await fetchViaStoreApi();
  if (apiResult.ok) {
    extracted = apiResult.items;
  } else {
    if (apiResult.blockedReason === 'ANTI_BOT_CHALLENGE') {
      console.error('BLOQUEADO: La web requiere verificación anti-bot/CAPTCHA.');
      process.exit(2);
    }
    console.log(
      `[Store API] No disponible (${apiResult.blockedReason}). Cambiando a fallback HTML...`
    );
    methodUsed = 'Fallback HTML';
    extracted = await fetchViaHtmlFallback();
  }

  if (extracted.length === 0) {
    console.error('No se pudieron extraer productos.');
    process.exit(1);
  }

  let existingCount = 0;
  let newCount = 0;
  const byCategory = {};

  const finalRows = extracted.map((item) => {
    const exists = checkAlreadyExists(item.name, existingBelcom);
    if (exists) existingCount += 1;
    else newCount += 1;

    byCategory[item.category] = (byCategory[item.category] || 0) + 1;

    return {
      ...item,
      ya_existe_en_mi_web: exists ? 'SI' : 'NO',
    };
  });

  writeCsv(finalRows, OUTPUT_CSV_PATH);

  console.log('\n=== RESUMEN DE EXTRACCIÓN ===');
  console.log(`Método utilizado: ${methodUsed}`);
  console.log(`Archivo generado: ${OUTPUT_CSV_PATH}`);
  console.log(`Total de productos extraídos: ${finalRows.length}`);
  console.log(`Ya existen en lib/products.ts (SI): ${existingCount}`);
  console.log(`Productos nuevos (NO): ${newCount}`);
  console.log('\nDesglose por categoría:');
  for (const [cat, count] of Object.entries(byCategory).sort((a, b) => b[1] - a[1])) {
    console.log(`  - ${cat}: ${count}`);
  }
}

main().catch((err) => {
  console.error('Error fatal en extracción:', err.message);
  process.exit(1);
});
