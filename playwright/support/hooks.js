import { Before, BeforeAll, AfterAll, After, setDefaultTimeout, Status } from '@cucumber/cucumber';
import { chromium } from 'playwright';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

setDefaultTimeout(60000);

let browser;

BeforeAll(async function () {
  browser = await chromium.launch({
    headless: false,
    slowMo: 1000,
  });
});

Before(async function (scenario) {
  this.scenarioName = scenario.pickle.name;


  this.context = await browser.newContext({
    recordVideo: {
      dir: path.join(__dirname, "videos"),
      size: { width: 640, height: 480 },
    }
  });


  this.page = await this.context.newPage();
  
  console.log(`--- Escenario iniciado: ${this.scenarioName} ---`);
});

After(async function (scenario) {
  if (this.page) {
    if (scenario.result.status === Status.FAILED) {
      const screenshotPath = path.join(__dirname, "screenshots");
      if (!fs.existsSync(screenshotPath)) fs.mkdirSync(screenshotPath);
      
      const fileName = `${this.scenarioName.replace(/ /g, '_')}.png`;
      await this.page.screenshot({ path: path.join(screenshotPath, fileName) });
      console.log('❌ Escenario fallido. Captura guardada.');
    }

    await this.page.close();
    await this.context.close();
  } else {
    console.log('⚠️ La página no fue creada, saltando limpieza.');
  }
});

AfterAll(async function () {
  if (browser) {
    await browser.close();
  }
});