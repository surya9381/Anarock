import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://krtapp.knowledgerealtytrust.com/auth/login');
  await page.getByRole('textbox', { name: 'Mobile Number/Email' }).fill('gyan.prakash+badm1@anarock.com');
  
  await page.getByRole('textbox', { name: 'Password' }).fill('5678');
  await Promise.all([
    page.waitForURL(/main\/dashboard/, { timeout: 60000 }),
    page.getByRole('button', { name: 'Login' }).click(),
  ]);
  await page.getByRole('listitem', { name: 'Switch' }).getByRole('link').click();
  await page.locator('#current_role').selectOption('1');
  await expect(page.locator('#status_message')).toHaveText(/Role changed\./, { timeout: 60000 });
  await page.getByRole('link', { description: 'Configure Portal', exact: true }).click();
  await page.getByText('Settings for the Complaint Box').click();
  await page.locator('div').filter({ hasText: /^Complaint BoxSettings for the Complaint Box$/ }).first().click();
  await page.locator("#commSettingsModalLabel").waitFor();
  if(await page.locator("[class='toggle check-status disabled disabled-danger']").first().isVisible())
  {
    await page.locator("[class='toggle check-status disabled disabled-danger']").first().click();
     await page.locator('#main-div-allow_members_to_access_complaintbox').waitFor();
    await expect(page.locator('#main-div-allow_members_to_access_complaintbox')).toContainText('Community setting updated successfully');
    await page.getByLabel('Configure Complaint Box').getByText('x', { exact: true }).click();
  }
  else
  {
    await page.getByLabel('Configure Complaint Box').getByText('x', { exact: true }).click();
  }
  await page.getByRole('listitem', { name: 'Switch' }).getByRole('link').click();
  await page.locator('#current_role').selectOption('13');
  
  await expect(page.locator('#status_message')).toContainText('Role changed.');
  await page.getByRole('link', { name: ' Helpdesk ' }).click();
  await page.locator("[class='submenu nav-show'] li").first().click();
  await expect(page).toHaveURL(/complaintbox\/complaint_box/);
  await page.getByRole('link', { name: 'Log a new Service Request' }).click();
 // await page.waitForTimeout(5000);
  
  if(await page.locator(".statusmessage").isVisible())
  {
    await expect(page.locator(".statusmessage")).toContainText("Your community has reached the limit of maximum %1$s can be logged per month. Please upgrade your Pricing Plan to Log more %1$s.")
  }
  else if(await page.locator("#category").first().isVisible())
  {
  await page.locator("#category").first().selectOption('2717');
  await page.getByRole('checkbox', { name: 'Is Urgent?' }).check();
  await page.getByRole('textbox').click();
  await page.getByRole('textbox').fill('abc');
  await page.getByLabel('Serviced by Staff:').selectOption('208196');
  await page.getByRole('checkbox', { name: 'SMS staff?' }).check();
  await page.getByRole('button', { name: ' Submit' }).click();
  await page.locator('#status_message_form').click();
  await expect(page.locator('#main-container')).toContainText('logged successfully.');
  }
  
});