import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://krtapp.knowledgerealtytrust.com/auth/login');
  await page.getByRole('textbox', { name: 'Mobile Number/Email' }).fill('gyan.prakash+badm1@anarock.com');
  
  await page.getByRole('textbox', { name: 'Password' }).fill('5678');
  await page.getByRole('button', { name: 'Login' }).click();
 // await expect(page).toHaveURL("https://krtapp.knowledgerealtytrust.com/main/dashboard");
  await page.getByRole('listitem', { name: 'Switch' }).getByRole('link').click();
  await page.locator('#current_role').selectOption('1');
   await page.waitForTimeout(5000);
  await expect(page.locator('#status_message')).toContainText('Role changed.');
  await page.getByRole('link', { description: 'Configure Portal', exact: true }).click();
  await page.getByText('Settings for the Complaint Box').click();
  //await page.locator('div').filter({ hasText: /^Complaint BoxSettings for the Complaint Box$/ }).first().click();
  await page.locator("#commSettingsModalLabel").waitFor();
  if(await page.locator("[class='toggle check-status disabled disabled-danger']").first().isVisible())
  {
     await page.getByLabel('Configure Complaint Box').getByText('x', { exact: true }).click();
  }
  else 
  {
    await page.locator("[class='toggle check-status disabled-success']").first().click();
    await page.waitForTimeout(5000);
    await expect(page.locator('#main-div-allow_members_to_access_complaintbox')).toContainText('Community setting updated successfully');
    await page.getByLabel('Configure Complaint Box').getByText('x', { exact: true }).click();
  }
  // await expect (page.locator("[class='toggle check-status disabled-success']").first()).toBeVisible();
  // await page.locator("[class='toggle check-status disabled-success']").first().click();

  // await expect(page.locator('#main-div-allow_members_to_access_complaintbox')).toContainText('Community setting updated successfully');
  // await page.getByLabel('Configure Complaint Box').getByText('x', { exact: true }).click();
  await page.getByRole('listitem', { name: 'Switch' }).getByRole('link').click();
  await page.locator('#current_role').selectOption('13');
  
  await page.getByRole('link', { name: ' Helpdesk ' }).click();
 await page.locator("[class='submenu nav-show'] li").first().click();
  await expect(page.locator("(//label)[8]")).toContainText('Complaint box is not enabled to the members of this community. For More details Please Contact Your Community Administrator.');
});