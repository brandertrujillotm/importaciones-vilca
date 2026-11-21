import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const CSV_PATH = path.join(__dirname, 'belcom_borrador.csv');
const PRODUCTS_TS_PATH = path.join(ROOT_DIR, 'lib', 'products.ts');
const BACKUP_TS_PATH = path.join(__dirname, 'products.backup.ts');
const IMAGES_DIR = path.join(ROOT_DIR, 'public', 'productos', 'belcom');

const VALID_CATEGORIES = [
  'Linea Casa-Audio',
  'Linea Casa-Video',
  'Linea Edificio-Audio',
  'Linea Edificio-Video',
  'Línea Oficina',
  'Línea Hotelería',
  'Conserjería',
  'Accesorios',
];

const FETCH_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  Accept: 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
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

// -------------------- Normalización y detección de duplicados --------------------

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

function normalizeCategory(rawCategory = '') {
  const trimmed = rawCategory.trim();
  if (VALID_CATEGORIES.includes(trimmed)) return trimmed;

  const norm = normalizeText(trimmed);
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
  return 'Accesorios';
}

function formatPrice(miPrecio = '', priceBelcom = '') {
  const chosen = (miPrecio || priceBelcom || '').trim();
  if (!chosen || /consultar/i.test(chosen)) return 'Consultar';

  const cleaned = chosen.replace(/[^0-9.,]/g, '');
  if (!cleaned) return 'Consultar';

  let normalized = cleaned;
  if (cleaned.includes(',') && cleaned.includes('.')) {
    normalized = cleaned.replace(/,/g, '');
  } else if (cleaned.includes(',')) {
    const parts = cleaned.split(',');
    normalized =
      parts[parts.length - 1].length === 3
        ? cleaned.replace(/,/g, '')
        : cleaned.replace(',', '.');
  }

  const num = Number.parseFloat(normalized);
  if (!Number.isFinite(num) || num <= 0) return 'Consultar';

  return `S/ ${num % 1 === 0 ? num.toFixed(0) : num.toFixed(2)}`;
}

function cleanDescription(rawDesc = '', name = '', category = '') {
  let desc = String(rawDesc)
    .replace(/Realice su compra des(?:de)? cualquier lugar\.?/gi, '')
    .replace(/Realice tu compra desde cualquier lugar\.?/gi, '')
    .replace(/Realice su compra desde su casa\.?/gi, '')
    .replace(/Reciba a sus visitas desde cualquier lugar de su casa\.?/gi, '')
    .replace(/Recomendaci[oó]n:\s*Debe ser instalado por un t[eé]cnico especiali[sz]?ado\.*/gi, '')
    .replace(/Recomendaci[oó]n:\s*Debe ser instalado por un electricista\.*/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  // Evitar que la descripción empiece repitiendo exactamente el nombre del producto
  if (name && normalizeText(desc).startsWith(normalizeText(name))) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const stripped = desc.replace(new RegExp(`^${escaped}[\\s.:–-]*`, 'i'), '').trim();
    if (stripped.length >= 12) {
      desc = stripped;
    }
  }

  if (!desc) {
    return `Equipo BELCOM de la línea ${category}.`;
  }

  // Acortar de manera limpia si es excesivamente larga
  if (desc.length > 220) {
    const cut = desc.slice(0, 217);
    const lastPeriod = cut.lastIndexOf('.');
    const lastSpace = cut.lastIndexOf(' ');
    if (lastPeriod > 90) {
      desc = cut.slice(0, lastPeriod + 1).trim();
    } else if (lastSpace > 90) {
      desc = `${cut.slice(0, lastSpace).trim()}...`;
    } else {
      desc = `${cut.trim()}...`;
    }
  }

  return desc;
}

function cleanSpecs(rawSpecs = '') {
  return Array.from(
    new Set(
      String(rawSpecs)
        .split('|')
        .map((s) => s.replace(/\s+/g, ' ').trim())
        .filter((s) => s.length >= 2)
    )
  );
}

// -------------------- Leer productos existentes de lib/products.ts --------------------

function parseExistingProducts(tsContent) {
  const existing = [];
  let maxId = 0;

  const blockRegex = /\{[^{}]*id:\s*(\d+)[\s\S]*?\}/g;
  let match;
  while ((match = blockRegex.exec(tsContent)) !== null) {
    const id = Number.parseInt(match[1], 10);
    if (id > maxId) maxId = id;

    const block = match[0];
    const nameMatch = block.match(/name:\s*(['"`])([\s\S]*?)\1/);
    const brandMatch = block.match(/brand:\s*(['"`])([\s\S]*?)\1/);

    if (nameMatch) {
      const name = nameMatch[2];
      existing.push({
        id,
        name,
        brand: brandMatch?.[2] || '',
        normalizedName: normalizeText(name),
        modelCodes: extractModelCodes(name),
      });
    }
  }

  return { existing, maxId };
}

function findExistingDuplicate(name, existingList) {
  const normName = normalizeText(name);
  const codes = extractModelCodes(name);

  for (const item of existingList) {
    if (item.normalizedName === normName) {
      return `nombre exacto (${item.brand} #${item.id}: ${item.name})`;
    }
    if (
      item.normalizedName.length >= 8 &&
      (normName.includes(item.normalizedName) || item.normalizedName.includes(normName))
    ) {
      return `nombre similar (${item.brand} #${item.id}: ${item.name})`;
    }
    if (codes.length > 0 && item.modelCodes.length > 0) {
      for (const code of codes) {
        if (item.modelCodes.includes(code)) {
          return `código ${code} (${item.brand} #${item.id}: ${item.name})`;
        }
      }
    }
  }

  return null;
}

// -------------------- Descarga de imágenes --------------------

function getExtensionFromUrl(imageUrl) {
  try {
    const pathname = new URL(imageUrl).pathname.toLowerCase();
    const ext = path.extname(pathname);
    if (ext === '.jpg' || ext === '.jpeg') return '.jpg';
    if (ext === '.png') return '.png';
    if (ext === '.webp') return '.webp';
  } catch {
    // ignorar URL inválida
  }
  return null;
}

function getExtensionFromContentType(contentType = '') {
  const ct = contentType.toLowerCase();
  if (ct.includes('image/png')) return '.png';
  if (ct.includes('image/webp')) return '.webp';
  if (ct.includes('image/jpeg') || ct.includes('image/jpg')) return '.jpg';
  return '.jpg';
}

async function downloadProductImage(imageUrl, slug) {
  if (!imageUrl) {
    return { ok: false, error: 'URL de imagen vacía', localPath: '' };
  }

  fs.mkdirSync(IMAGES_DIR, { recursive: true });

  const urlExt = getExtensionFromUrl(imageUrl);
  // Si ya existe en disco con alguna extensión válida, reutilizarla sin descargar
  for (const candidateExt of urlExt ? [urlExt] : ['.png', '.jpg', '.webp']) {
    const existingFile = path.join(IMAGES_DIR, `${slug}${candidateExt}`);
    if (fs.existsSync(existingFile) && fs.statSync(existingFile).size > 0) {
      return {
        ok: true,
        cached: true,
        localPath: `/productos/belcom/${slug}${candidateExt}`,
      };
    }
  }

  try {
    const res = await fetch(imageUrl, { headers: FETCH_HEADERS });
    if (!res.ok) {
      return { ok: false, error: `HTTP ${res.status}`, localPath: '' };
    }

    const contentType = res.headers.get('content-type') || '';
    if (!contentType.startsWith('image/')) {
      return { ok: false, error: `Tipo no imagen (${contentType})`, localPath: '' };
    }

    const ext = urlExt || getExtensionFromContentType(contentType);
    const arrayBuffer = await res.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    if (buffer.length === 0) {
      return { ok: false, error: 'Imagen vacía (0 bytes)', localPath: '' };
    }

    const targetFile = path.join(IMAGES_DIR, `${slug}${ext}`);
    fs.writeFileSync(targetFile, buffer);

    return {
      ok: true,
      cached: false,
      localPath: `/productos/belcom/${slug}${ext}`,
    };
  } catch (err) {
    return { ok: false, error: err.message, localPath: '' };
  }
}

// -------------------- Serialización segura de nuevos productos --------------------

function escapeTsSingleQuote(str = '') {
  return String(str)
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'")
    .replace(/\r?\n/g, ' ');
}

function formatProductObjectTs(product) {
  const specsLines =
    product.specs.length > 0
      ? `,\n    specs: [\n${product.specs
          .map((s) => `      '${escapeTsSingleQuote(s)}'`)
          .join(',\n')}\n    ]`
      : '';

  return [
    '  {',
    `    id: ${product.id},`,
    `    name: '${escapeTsSingleQuote(product.name)}',`,
    `    price: '${escapeTsSingleQuote(product.price)}',`,
    `    brand: '${escapeTsSingleQuote(product.brand)}',`,
    `    category: '${escapeTsSingleQuote(product.category)}',`,
    `    image: '${escapeTsSingleQuote(product.image)}',`,
    `    description: '${escapeTsSingleQuote(product.description)}'${specsLines}`,
    '  }',
  ].join('\n');
}

// -------------------- Ejecución principal --------------------

async function main() {
  console.log('=== Importador de Productos BELCOM a lib/products.ts ===');

  if (!fs.existsSync(CSV_PATH)) {
    throw new Error(`No se encontró el archivo CSV: ${CSV_PATH}`);
  }
  if (!fs.existsSync(PRODUCTS_TS_PATH)) {
    throw new Error(`No se encontró lib/products.ts: ${PRODUCTS_TS_PATH}`);
  }

  // 1. Copia de respaldo obligatoria antes de tocar nada
  fs.copyFileSync(PRODUCTS_TS_PATH, BACKUP_TS_PATH);
  console.log(`Respaldo creado en: ${BACKUP_TS_PATH}`);

  const tsContent = fs.readFileSync(PRODUCTS_TS_PATH, 'utf8');
  const { existing, maxId } = parseExistingProducts(tsContent);
  console.log(`Productos actuales en lib/products.ts: ${existing.length} (último ID: ${maxId})`);

  const csvRows = parseCsv(fs.readFileSync(CSV_PATH, 'utf8'));
  console.log(`Filas leídas desde CSV: ${csvRows.length}`);

  let skippedByCsvFlag = 0;
  let skippedByExistingMatch = 0;
  const skippedDetails = [];
  const failedImages = [];
  const productsToAdd = [];

  // Copia mutable para evitar también duplicados dentro del mismo CSV
  const knownProducts = [...existing];
  const usedSlugs = new Set();
  let nextId = maxId + 1;

  for (const row of csvRows) {
    const cleanName = (row.name || '').replace(/\s+/g, ' ').trim();
    if (!cleanName) continue;

    if ((row.ya_existe_en_mi_web || '').toUpperCase() === 'SI') {
      skippedByCsvFlag += 1;
      continue;
    }

    const dupReason = findExistingDuplicate(cleanName, knownProducts);
    if (dupReason) {
      skippedByExistingMatch += 1;
      skippedDetails.push(`  - Omitido "${cleanName}" -> coincide por ${dupReason}`);
      continue;
    }

    const category = normalizeCategory(row.category);
    const price = formatPrice(row.mi_precio, row.price_belcom);
    const description = cleanDescription(row.description, cleanName, category);
    const specs = cleanSpecs(row.specs);

    // Generar slug único para la imagen local
    let baseSlug = slugify(cleanName) || `belcom-${nextId}`;
    let finalSlug = baseSlug;
    let suffix = 2;
    while (usedSlugs.has(finalSlug)) {
      finalSlug = `${baseSlug}-${suffix}`;
      suffix += 1;
    }
    usedSlugs.add(finalSlug);

    const imgResult = await downloadProductImage(row.image_url, finalSlug);
    if (!imgResult.ok) {
      failedImages.push({
        name: cleanName,
        url: row.image_url,
        error: imgResult.error,
      });
      console.warn(`[Imagen FALLÓ] ${cleanName}: ${imgResult.error}`);
      continue;
    }

    console.log(
      `[OK ${imgResult.cached ? 'caché' : 'descargada'}] #${nextId} ${cleanName} -> ${imgResult.localPath}`
    );

    const newProduct = {
      id: nextId,
      name: cleanName,
      price,
      brand: 'BELCOM',
      category,
      image: imgResult.localPath,
      description,
      specs,
    };

    productsToAdd.push(newProduct);
    knownProducts.push({
      id: nextId,
      name: cleanName,
      brand: 'BELCOM',
      normalizedName: normalizeText(cleanName),
      modelCodes: extractModelCodes(cleanName),
    });
    nextId += 1;
  }

  // 3. Fusión quirúrgica en lib/products.ts (sin alterar ningún producto existente)
  if (productsToAdd.length > 0) {
    const closingArrayMatch = tsContent.match(/(\}\s*)\n\];\s*$/);
    if (!closingArrayMatch) {
      throw new Error(
        'No se encontró el cierre esperado "}\\n];" al final de lib/products.ts'
      );
    }

    const formattedNewItems = productsToAdd.map(formatProductObjectTs).join(',\n');
    const updatedTs = tsContent.replace(
      /(\}\s*)\n\];\s*$/,
      `$1,\n${formattedNewItems}\n];\n`
    );

    fs.writeFileSync(PRODUCTS_TS_PATH, updatedTs, 'utf8');
  }

  const totalSkipped = skippedByCsvFlag + skippedByExistingMatch;
  const finalTotal = existing.length + productsToAdd.length;

  console.log('\n=== RESUMEN DE IMPORTACIÓN ===');
  console.log(`Productos nuevos BELCOM agregados: ${productsToAdd.length}`);
  console.log(
    `Productos omitidos por ya existir: ${totalSkipped} (${skippedByCsvFlag} marcados SI en CSV + ${skippedByExistingMatch} detectados por modelo/código en lib/products.ts)`
  );
  if (skippedDetails.length > 0) {
    console.log('Detalle de coincidencias adicionales omitidas:');
    skippedDetails.forEach((line) => console.log(line));
  }
  console.log(`Imágenes fallidas al descargar: ${failedImages.length}`);
  if (failedImages.length > 0) {
    failedImages.forEach((f) =>
      console.log(`  - ${f.name}: ${f.error} (${f.url})`)
    );
  }
  console.log(`Total final de productos en lib/products.ts: ${finalTotal}`);
}

main().catch((err) => {
  console.error('Error fatal en importación:', err.message);
  process.exit(1);
});
