import { When, Then } from '@cucumber/cucumber';
import { Comentario } from '../page/comentarioPage.js';

Then('I make the comment', async function () {
  this.comentarioPage = new Comentario(this.page); 
  await this.comentarioPage.comentario();
});

When('validate that this is the comment', async function () {
  this.comentarioPage.verifyComentarioVisible();
});

