// Script para capturar screenshots dos sites do portfólio
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const SITES = [
  { file: 'clinica-inove.jpg', url: 'https://clinicainove.github.io', name: 'Clínica Inove' },
  { file: 'bom-jesus-gas.jpg', url: 'https://bomjesusgas.github.io', name: 'Bom Jesus Gás' },
  { file: 'kibox.jpg', url: 'https://vidracariakibox.github.io', name: 'Vidraçaria Kibox' },
  { file: 'alyara.jpg', url: 'https://alyaravidracaria.github.io', name: 'Vidraçaria Alyara' },
  { file: 'montabox.jpg', url: 'https://vidracariamontabox.vercel.app', name: 'Montabox' },
];

const OUT_DIR = path.join(__dirname, 'public', 'portfolio');

async function run() {
  if (!fs.existsSync(OUT_DIR)) {
    fs.mkdirSync(OUT_DIR, { recursive: true });
  }

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });

  for (const site of SITES) {
    const outPath = path.join(OUT_DIR, site.file);
    console.log(`Capturing ${site.name} → ${site.url}`);
    try {
      const page = await context.newPage();
      await page.goto(site.url, { waitUntil: 'networkidle', timeout: 30000 });
      await page.waitForTimeout(2000);
      await page.screenshot({ path: outPath, type: 'jpeg', quality: 90 });
      await page.close();
      console.log(`  ✓ Saved to ${outPath}`);
    } catch (err) {
      console.error(`  ✗ Failed: ${err.message}`);
      // Create placeholder
      await createPlaceholder(outPath, site.name);
    }
  }

  await browser.close();
  console.log('Done.');
}

async function createPlaceholder(outPath, name) {
  // Simple SVG placeholder converted to PNG-ish approach via page
  console.log(`  → Creating placeholder for ${name}`);
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.setContent(`
    <html>
      <body style="margin:0;background:#1E242D;display:flex;align-items:center;justify-content:center;height:100vh;">
        <div style="text-align:center;font-family:sans-serif;color:white;">
          <div style="font-size:48px;font-weight:700;letter-spacing:-1px;">${name}</div>
          <div style="font-size:18px;color:#7A8CA9;margin-top:12px;">Em breve</div>
        </div>
      </body>
    </html>
  `);
  await page.screenshot({ path: outPath, type: 'jpeg', quality: 90 });
  await page.close();
  await browser.close();
  console.log(`  ✓ Placeholder saved`);
}

run().catch(console.error);
