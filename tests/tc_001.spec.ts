import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://krtapp.knowledgerealtytrust.com/auth/login');
  await page.getByRole('textbox', { name: 'Mobile Number/Email' }).fill('gyan.prakash+badm1@anarock.com');
  await page.getByRole('textbox', { name: 'Password' }).fill('5678');
  await Promise.all([
    page.waitForURL(/(main\/dashboard|complaintbox|smart_forum|community)/, { timeout: 60000 }),
    page.getByRole('button', { name: 'Login' }).click(),
  ]);
  await expect(page.getByRole('link', { name: 'Logo Prestige Tech Park' })).toBeVisible();
  await page.getByRole('listitem', { name: 'Switch' }).getByRole('link').click();
  await page.locator('#current_role').selectOption('1');
  await page.getByRole('link', { description: 'Configure Portal', exact: true }).click();
  await page.locator('div').filter({ hasText: /^Complaint BoxSettings for the Complaint Box$/ }).first().click();
  //   [class='toggle check-status disabled disabled-danger']
  //   [class='toggle check-status disabled-success']
 
  await expect (page.locator("[class='toggle check-status disabled-success']").first()).toBeVisible();
//  await page.locator('.check').first().click();
//  await expect(page.locator('#main-div-allow_members_to_access_complaintbox')).toContainText('Community setting updated successfully');
  await page.getByLabel('Configure Complaint Box').getByText('x', { exact: true }).click();
 
  await page.getByRole('link', { name: ' Helpdesk ' }).click();
  await page.locator("[class='submenu nav-show'] li").first().click();
  await page.getByRole('link', { name: 'Log a new Service Request' }).click();
  await page.getByLabel('Category').selectOption('2717');
  await page.getByRole('checkbox', { name: 'Is Urgent?' }).check();
  await page.getByRole('textbox').click();
  await page.getByRole('textbox').fill('abc');
  await page.getByLabel('Serviced by Staff:').selectOption('208196');
  await page.getByRole('checkbox', { name: 'SMS staff?' }).check();
  await page.getByRole('button', { name: ' Submit' }).click();
  await page.locator('#status_message_form').click();
  await expect(page.locator('#main-container')).toContainText('logged successfully.');
});

