import { expect } from '@playwright/test';

export class Comentario {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page; 
    this.btnCerrar = page.getByRole('dialog', { name: 'Instrucciones para activar' }).getByLabel('Cerrar');
    this.btnComentario = page.getByRole('button', { name: '¿Qué estás pensando, Silos?' });
    this.txtComentario = page.getByRole('paragraph');
    this.btnPublicar = page.getByRole('button', { name: 'Publicar' });
    this.lblmodal = page.getByText('Publicando').locator('visible=true');
    this.lblComentario = page.getByText('Hola Mundo soy Erick');
  }


  async comentario() {
    await expect(this.btnCerrar).toBeVisible({ timeout: 10000 });
    await this.btnCerrar.click();
    await this.btnComentario.click();
    await expect(this.txtComentario).toBeVisible({ timeout: 10000 });
    await this.txtComentario.fill('Hola Mundo soy Erick');
    await this.btnPublicar.click();
  };

  async verifyComentarioVisible (){
    await expect(this.lblComentario).toBeVisible({ timeout: 60000 });
  }
}
