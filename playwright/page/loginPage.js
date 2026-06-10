import { expect } from '@playwright/test';

export class Login {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page; 
    this.txtEmail = page.locator('#email');
    this.txtPass = page.locator('#pass');
    this.btnLogin = page.locator('[name="login"]');
    this.linkFacebook = page.getByRole('link', { name: 'Facebook' });
  }

  async open(url) {
    await this.page.goto(url);
  }

  async login(username, password) {
    await this.txtEmail.fill(username);
    await this.page.waitForTimeout(3000); // TODO: Se implementa waitForTimeout de 3s para mitigar la detección de automatización.
// Esto evita que el sitio dispare un Captcha/Challenge de validación humana.
    await this.txtPass.fill(password);
    await this.page.waitForTimeout(3000); // TODO: Se implementa waitForTimeout de 3s para mitigar la detección de automatización.
// Esto evita que el sitio dispare un Captcha/Challenge de validación humana.
    await this.btnLogin.click();
  }

  async verifyHomeVisible (){  
    await expect(this.linkFacebook).toBeVisible({ timeout: 60000 });
  }

};

