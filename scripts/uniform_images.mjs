import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { removeBackground } from '@imgly/background-removal-node';

// Cargar la misma instancia de sharp que usa @imgly/background-removal-node
// para evitar conflicto de doble DLL (libvips/glib) en Windows
const imglyRequire = createRequire(
  new URL('../node_modules/@imgly/background-removal-node/package.json', import.meta.url)
);
const sharp = imglyRequire('sharp');

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const PRODUCTS_TS_PATH = path.join(ROOT_DIR, 'lib', 'products.ts');
const BACKUP_TS_PATH = path.join(__dirname, 'products_pre_images.backup.ts');
const UNIFORM_DIR = path.join(ROOT_DIR, 'public', 'productos', 'uniform');

const CANVAS_SIZE = 800;
const PADDING_RATIO = 0.1; // ~10% de aire por lado
const INNER_BOX = Math.round(CANVAS_SIZE * (1 - PADDING_RATIO * 2)); // 640x640

const FETCH_HEADERS = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  Accept: 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
};

function slugify(str = '') {
  return String(str)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
}

function parseProductsFromTs(tsContent) {
  const list = [];
  const blockRegex = /\{[^{}]*id:\s*(\d+)[\s\S]*?\n  \}/g;
  let match;
  while ((match = blockRegex.exec(tsContent)) !== null) {
    const id = Number.parseInt(match[1], 10);
    const block = match[0];
    const nameMatch = block.match(/name:\s*(['"`])([\s\S]*?)\1/);
    const imgMatch = block.match(/image:\s*(['"`])([\s\S]*?)\1/);

    if (nameMatch && imgMatch) {
      list.push({
        id,
        name: nameMatch[2],
        image: imgMatch[2],
      });
    }
  }
  return list;
}

async function loadImageBuffer(imageRef) {
  if (/^https?:\/\//i.test(imageRef)) {
    const res = await fetch(imageRef, { headers: FETCH_HEADERS, redirect: 'follow' });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} al descargar ${imageRef}`);
    }
    const arrayBuffer = await res.arrayBuffer();
    const buf = Buffer.from(arrayBuffer);
    if (buf.length < 100) {
      throw new Error(`Imagen descargada vacía o corrupta (${buf.length} bytes)`);
    }
    return buf;
  }

  const localAbs = path.join(ROOT_DIR, 'public', imageRef.replace(/^\/+/, ''));
  if (!fs.existsSync(localAbs)) {
    throw new Error(`Archivo local no encontrado: ${localAbs}`);
  }
  return fs.readFileSync(localAbs);
}

/**
 * Detecta si una imagen PNG/WebP ya viene recortada profesionalmente con transparencia real
 * (al menos 3 de 4 esquinas transparentes y > 8% del área total transparente).
 */
async function alreadyHasCutoutAlpha(buffer) {
  const { data, info } = await sharp(buffer)
    .ensureAlpha()
    .resize(100, 100, { fit: 'fill' })
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height, channels } = info;
  if (channels < 4) return false;

  const alphaAt = (x, y) => data[(y * width + x) * channels + 3];
  const corners = [
    alphaAt(1, 1),
    alphaAt(width - 2, 1),
    alphaAt(1, height - 2),
    alphaAt(width - 2, height - 2),
  ];
  const transparentCorners = corners.filter((a) => a < 20).length;
  if (transparentCorners < 3) return false;

  let transparentPixels = 0;
  const totalPixels = width * height;
  for (let i = 3; i < data.length; i += channels) {
    if (data[i] < 20) transparentPixels += 1;
  }

  return transparentPixels / totalPixels >= 0.08;
}

async function processSingleProduct(product, index, total) {
  const slug = slugify(product.name) || `producto-${product.id}`;
  const fileName = `${product.id}-${slug}.webp`;
  const targetPath = path.join(UNIFORM_DIR, fileName);
  const publicPath = `/productos/uniform/${fileName}`;

  // Si ya fue procesado anteriormente, reutilizar sin reprocesar
  if (fs.existsSync(targetPath) && fs.statSync(targetPath).size > 1000) {
    console.log(`[${index}/${total}] [CACHÉ] #${product.id} ${product.name} -> ${publicPath}`);
    return { ok: true, id: product.id, publicPath, mode: 'cached' };
  }

  const sourceBuffer = await loadImageBuffer(product.image);

  // Normalizar entrada a PNG RGBA
  const normalizedPng = await sharp(sourceBuffer)
    .rotate()
    .ensureAlpha()
    .png()
    .toBuffer();

  let cutoutBuffer;
  let mode = 'ai-bg-removed';

  if (await alreadyHasCutoutAlpha(normalizedPng)) {
    cutoutBuffer = normalizedPng;
    mode = 'alpha-preserved';
  } else {
    const inputBlob = new Blob([normalizedPng], { type: 'image/png' });
    const resultBlob = await removeBackground(inputBlob, {
      output: {
        format: 'image/png',
        quality: 1,
      },
    });
    cutoutBuffer = Buffer.from(await resultBlob.arrayBuffer());
  }

  // Recortar márgenes transparentes sobrantes (trim)
  let trimmedBuffer = cutoutBuffer;
  try {
    trimmedBuffer = await sharp(cutoutBuffer)
      .ensureAlpha()
      .trim({ threshold: 10 })
      .png()
      .toBuffer();
  } catch {
    // Si trim falla por imagen muy uniforme, continuar con cutoutBuffer
    trimmedBuffer = cutoutBuffer;
  }

  // Redimensionar para que quepa en 640x640 (10% margen en lienzo 800x800)
  const fittedBuffer = await sharp(trimmedBuffer)
    .resize(INNER_BOX, INNER_BOX, {
      fit: 'inside',
      withoutEnlargement: false,
      kernel: sharp.kernel.lanczos3,
    })
    .png()
    .toBuffer();

  // Componer centrado en lienzo cuadrado transparente 800x800 y guardar en WebP con canal alfa
  await sharp({
    create: {
      width: CANVAS_SIZE,
      height: CANVAS_SIZE,
      channels: 4,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    },
  })
    .composite([{ input: fittedBuffer, gravity: 'center' }])
    .webp({ quality: 88, alphaQuality: 100, effort: 4 })
    .toFile(targetPath);

  const sizeKb = (fs.statSync(targetPath).size / 1024).toFixed(1);
  console.log(
    `[${index}/${total}] [OK:${mode}] #${product.id} ${product.name} -> ${publicPath} (${sizeKb} KB)`
  );

  return { ok: true, id: product.id, publicPath, mode };
}

function updateProductsTsImages(tsContent, imageByProductId) {
  let updated = tsContent;
  let updatedCount = 0;

  for (const [idStr, newImagePath] of Object.entries(imageByProductId)) {
    const id = Number(idStr);
    const blockRegex = new RegExp(`(\\{[^{}]*id:\\s*${id},[\\s\\S]*?\\n  \\})`, 'm');
    const match = updated.match(blockRegex);
    if (!match) continue;

    const originalBlock = match[1];
    const newBlock = originalBlock.replace(
      /image:\s*(['"`])[\s\S]*?\1/,
      `image: '${newImagePath}'`
    );

    if (newBlock !== originalBlock) {
      updated = updated.replace(originalBlock, newBlock);
    }
    updatedCount += 1;
  }

  return { updated, updatedCount };
}

async function main() {
  console.log('=== Uniformizador de Imágenes Transparentes (800x800 WebP) ===');

  if (!fs.existsSync(BACKUP_TS_PATH)) {
    fs.copyFileSync(PRODUCTS_TS_PATH, BACKUP_TS_PATH);
    console.log(`Respaldo creado en: ${BACKUP_TS_PATH}`);
  } else {
    console.log(`Respaldo verificado en: ${BACKUP_TS_PATH}`);
  }

  fs.mkdirSync(UNIFORM_DIR, { recursive: true });

  const tsContent = fs.readFileSync(PRODUCTS_TS_PATH, 'utf8');
  const productsList = parseProductsFromTs(tsContent);
  console.log(`Total de productos a procesar: ${productsList.length}\n`);

  const imageByProductId = {};
  const failed = [];
  const stats = { 'ai-bg-removed': 0, 'alpha-preserved': 0, cached: 0 };

  for (let i = 0; i < productsList.length; i += 1) {
    const product = productsList[i];
    try {
      const res = await processSingleProduct(product, i + 1, productsList.length);
      imageByProductId[res.id] = res.publicPath;
      stats[res.mode] = (stats[res.mode] || 0) + 1;
    } catch (err) {
      console.error(
        `[${i + 1}/${productsList.length}] [ERROR] #${product.id} ${product.name}: ${err.message}`
      );
      failed.push({
        id: product.id,
        name: product.name,
        source: product.image,
        error: err.message,
      });
    }
  }

  const { updated, updatedCount } = updateProductsTsImages(tsContent, imageByProductId);
  fs.writeFileSync(PRODUCTS_TS_PATH, updated, 'utf8');

  console.log('\n=== RESUMEN DE UNIFORMIZACIÓN ===');
  console.log(`Productos procesados con éxito: ${updatedCount} de ${productsList.length}`);
  console.log(`  - Fondo eliminado con IA: ${stats['ai-bg-removed']}`);
  console.log(`  - Transparencia original preservada + encuadre 800x800: ${stats['alpha-preserved']}`);
  console.log(`  - Reutilizadas desde caché: ${stats.cached}`);
  console.log(`Fallos: ${failed.length}`);
  if (failed.length > 0) {
    console.log('Detalle de fallos:');
    failed.forEach((f) => console.log(`  - #${f.id} ${f.name} (${f.source}): ${f.error}`));
  }
}

main().catch((err) => {
  console.error('Error fatal en uniformización:', err);
  process.exit(1);
});
