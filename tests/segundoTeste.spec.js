import { test, expect } from '@playwright/test';

test('Login com falha', async ({ page }) => {
  await page.goto('https://marvin-runner-dev.web.app/login');

  await expect(page.getByRole('heading', { name: 'Marvin Script Runner' })).toBeVisible();

  await page.getByRole('textbox', { name: 'E-mail' }).fill('testekemilly@gmail.com');

  await page.getByRole('textbox', { name: 'Senha' }).fill('123456123456');

  await page.getByRole('button', { name: 'Entrar' }).click();

  await expect(page.getByRole('heading', { name: 'Erro de Login' })).toBeVisible();

});


test('Login com sucesso', async ({ page }) => {
  await page.goto('https://marvin-runner-dev.web.app/login');

  await expect(page.getByRole('heading', { name: 'Marvin Script Runner' })).toBeVisible();

  await page.getByRole('textbox', { name: 'E-mail' }).fill('testekemilly@gmail.com');

  await page.getByRole('textbox', { name: 'Senha' }).fill('123456');

  await page.getByRole('button', { name: 'Entrar' }).click();

  await expect(page.getByRole('heading', { name: 'Scripts', exact: true })).toBeVisible();

});
