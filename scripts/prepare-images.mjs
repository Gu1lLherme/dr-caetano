// Gera os recursos de imagem a partir do material em .docs/
// Uso: npm run images
import sharp from 'sharp';

const SRC_LOGO = '.docs/logo.jpg';
const SRC_CARTAZ = '.docs/Adv.jpg';
const BG = { r: 4, g: 20, b: 10 }; // --cor-fundo #04140A

// 1) Monograma "CA" com fundo transparente.
//    O logo é dourado sobre preto: alfa = canal mais claro, cor = des-multiplicada.
async function monograma() {
  const { data, info } = await sharp(SRC_LOGO)
    .extract({ left: 440, top: 10, width: 400, height: 295 })
    .raw()
    .toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0, j = 0; i < data.length; i += info.channels, j += 4) {
    const [r, g, b] = [data[i], data[i + 1], data[i + 2]];
    let a = Math.max(r, g, b);
    a = a < 18 ? 0 : Math.min(255, Math.round(((a - 18) / (255 - 18)) * 255 * 1.15));
    const k = a ? 255 / Math.max(r, g, b, 1) : 0;
    out[j] = Math.min(255, Math.round(r * k));
    out[j + 1] = Math.min(255, Math.round(g * k));
    out[j + 2] = Math.min(255, Math.round(b * k));
    out[j + 3] = a;
  }
  const png = await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
    .trim({ threshold: 1 })
    .png()
    .toBuffer();
  await sharp(png).toFile('src/assets/monograma.png');
  return png;
}

// 2) Foto do advogado: retrato circular (com o anel dourado) e cantos transparentes.
//    Anel detectado em .docs/foto do adv.jpg: centro (316, 306), raio externo ~301 px.
const FOTO = { src: '.docs/foto do adv.jpg', cx: 316, cy: 306, r: 300 };
async function foto() {
  const { cx, cy, r } = FOTO;
  const d = r * 2;
  const mask = Buffer.from(`<svg width="${d}" height="${d}"><circle cx="${r}" cy="${r}" r="${r - 0.5}" fill="#fff"/></svg>`);
  await sharp(FOTO.src)
    .extend({ top: 10, bottom: 10, left: 10, right: 10, background: '#0b1422' })
    .extract({ left: cx - r + 10, top: cy - r + 10, width: d, height: d })
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toFile('src/assets/advogado.png');
}

// 3b) Imagens de fundo das seções (origem e licença em .docs/fundos/CREDITOS.md).
//     Dessaturadas e escurecidas: ficam atrás de uma camada verde, só como textura.
async function fundos() {
  const fs = await import('node:fs');
  for (const f of fs.readdirSync('.docs/fundos').filter((n) => n.endsWith('.jpg'))) {
    await sharp(`.docs/fundos/${f}`)
      .resize({ width: 1920, withoutEnlargement: true })
      .modulate({ saturation: 0.55, brightness: 0.85 })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(`src/assets/fundos/${f}`);
  }
}

// 3) Ícones do site (favicon / apple-touch) e imagem Open Graph.
async function icones(mono) {
  const square = async (size, pad) => {
    const inner = Math.round(size * (1 - pad * 2));
    const m = await sharp(mono).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
    return sharp({ create: { width: size, height: size, channels: 4, background: { ...BG, alpha: 1 } } })
      .composite([{ input: m, gravity: 'center' }])
      .png();
  };
  await (await square(512, 0.12)).toFile('public/icon-512.png');
  await (await square(180, 0.12)).toFile('public/apple-touch-icon.png');
  await (await square(48, 0.06)).toFile('public/favicon-48.png');

  const m = await sharp(mono).resize(300).toBuffer();
  const f = await sharp('src/assets/advogado.png').resize(470).toBuffer();
  const svgText = Buffer.from(`<svg width="700" height="630" xmlns="http://www.w3.org/2000/svg">
    <text x="60" y="430" font-family="Georgia, serif" font-size="78" fill="#F1E8CC" letter-spacing="6">CAETANO</text>
    <text x="64" y="490" font-family="Georgia, serif" font-size="34" fill="#E7C67B" letter-spacing="14">ADVOCACIA</text>
    <text x="64" y="545" font-family="Arial, sans-serif" font-size="24" fill="#F1E8CC" letter-spacing="3">OAB/SE Nº 7768 · Aracaju/SE</text>
  </svg>`);
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: BG } })
    .composite([
      { input: f, left: 1200 - 470 - 70, top: 80 },
      { input: m, left: 60, top: 70 },
      { input: svgText, left: 0, top: 0 },
    ])
    .jpeg({ quality: 85 })
    .toFile('public/og-image.jpg');
}

const mono = await monograma();
await foto();
await fundos();
await icones(mono);
console.log('Imagens geradas.');
