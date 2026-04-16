import { test } from '@playwright/test'

test('shows CheersAI branding', async ({ page }) => {
  await page.goto('/md/')
  const title = await page.title()
  if (!/CheersAI-TS/.test(title)) {
    throw new Error(`Unexpected page title: ${title}`)
  }
})
