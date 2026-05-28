import { test, expect } from '@playwright/test';

// Com o beforeEach conseguemos executar o login antes de cada teste!
test.beforeEach(async ({ page }) => {

    await page.goto('https://marvin-runner-dev.web.app/login');

    await page.getByRole('textbox', { name:'E-mail' }).fill('testekemilly@gmail.com');

    await page.getByRole('textbox', { name:'Senha' }).fill('123456');

    await page.getByRole('button', { name:'Entrar' }).click();

});


// Função auxiliar para abrir o Update Scripts, acessar o campo Script Names e limpar o campo caso ele já possua algum valor preenchido.
async function abrirUpdateScripts(page) {

    await page.getByRole('button', { name:'Update Scripts' }).click();

    const scriptNames = page.getByRole('textbox', { name: 'Script Names' });

    const valorAtual = await scriptNames.inputValue();

    if (valorAtual !== '') { 
        await scriptNames.clear();
    }

    return scriptNames;
}


// Teste com sucesso
test('Preencher Update Scripts', async ({ page }) => {

    const scriptNames = await abrirUpdateScripts(page);

    await scriptNames.fill('script_1\nscript_2\nscript_3');

    await page.getByRole('button', { name: 'Update L' }).click();

    await expect(page.getByText('The script list has been refreshed.', { exact: true })).toBeVisible();

});


// Teste com falha
test('Erro ao clicar em Update List', async ({ page }) => {

    await abrirUpdateScripts(page);

    await page.getByRole('button', { name: 'Update L' }).click();

    await expect(page.getByText('Please enter script names to update the list.', { exact: true })).toBeVisible();

});



// Teste clicar no Logout para sair do sistema
test('Logout - Sair do sistema', async ({ page }) => {

    await page.getByRole('button', { name: 'Logout' }).click();

    await expect(page.getByText('Acesse sua conta ou crie uma')).toBeVisible();

});


// Teste clicar no Logout para sair do sistema
test('Logout - Sair do sistemaaa', async ({ page }) => {

    await page.getByRole('button', { name: 'Logout' }).click();

    await expect(page.getByText('Acesse sua conta ou crie uma')).toBeVisible();

});