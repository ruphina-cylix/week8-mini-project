import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'

const baseUrl = 'http://127.0.0.1:5173'
await mkdir('screenshots', { recursive: true })

// Use the locally installed Chrome browser to check the three required pages.
const browser = await chromium.launch({ channel: 'chrome', headless: true })

try {
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 })
  const page = await desktop.newPage()
  const consoleErrors = []
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text())
  })
  await page.goto(baseUrl)
  await page.getByRole('heading', { name: 'Shop all products' }).waitFor()
  if (await page.locator('[data-slot="card"]').count() !== 6) throw new Error('Expected six product cards')
  await page.screenshot({ path: 'screenshots/product-listing.png', fullPage: true })
  await page.getByRole('button', { name: 'Plant-based' }).click()
  if (await page.locator('[data-slot="card"]').count() !== 1) throw new Error('Category filter failed')
  await page.getByRole('button', { name: 'All', exact: true }).click()
  await page.getByRole('textbox', { name: 'Search products' }).fill('mocha')
  if (await page.locator('[data-slot="card"]').count() !== 1) throw new Error('Product search failed')
  await page.getByRole('textbox', { name: 'Search products' }).fill('')

  await page.getByRole('link', { name: 'View Classic Latte' }).click()
  await page.getByRole('heading', { name: 'Classic Latte' }).waitFor()
  await page.waitForFunction(() => window.scrollY === 0)
  await page.screenshot({ path: 'screenshots/product-detail.png', fullPage: true })
  await page.getByRole('button', { name: 'Add to cart' }).click()
  await page.getByRole('link', { name: /Cart/ }).click()
  await page.getByRole('heading', { name: 'Shopping cart' }).waitFor()
  await page.getByRole('button', { name: 'Increase Classic Latte quantity' }).click()
  await page.reload()
  await page.getByText('2 items in your cart').waitFor()

  await page.getByRole('link', { name: 'Continue shopping' }).click()
  await page.getByRole('button', { name: 'Add Vanilla Bean to cart' }).click()
  await page.getByRole('link', { name: /Cart/ }).click()
  await page.getByText('3 items in your cart').waitFor()
  await page.getByText('₱375', { exact: true }).first().waitFor()
  await page.screenshot({ path: 'screenshots/cart.png', fullPage: true })
  await page.getByRole('button', { name: 'Remove Classic Latte' }).click()
  await page.getByText('1 item in your cart').waitFor()
  await page.getByRole('button', { name: 'Clear cart' }).click()
  await page.getByRole('heading', { name: 'Your cart is empty' }).waitFor()
  await desktop.close()

  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 })
  const mobilePage = await mobile.newPage()
  mobilePage.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text())
  })
  await mobilePage.goto(baseUrl)
  await mobilePage.getByRole('heading', { name: 'Shop all products' }).waitFor()
  await mobilePage.screenshot({ path: 'screenshots/mobile-product-listing.png', fullPage: true })
  if (await mobilePage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)) {
    throw new Error('Mobile product listing has horizontal overflow')
  }
  await mobilePage.getByRole('link', { name: 'View Classic Latte' }).click()
  await mobilePage.getByRole('heading', { name: 'Classic Latte' }).waitFor()
  if (await mobilePage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)) {
    throw new Error('Mobile product detail has horizontal overflow')
  }
  await mobilePage.getByRole('link', { name: 'Back to shop' }).click()
  await mobilePage.getByRole('button', { name: 'Add Classic Latte to cart' }).click()
  await mobilePage.getByRole('link', { name: /Cart/ }).click()
  await mobilePage.getByRole('heading', { name: 'Shopping cart' }).waitFor()
  await mobilePage.screenshot({ path: 'screenshots/mobile-cart.png', fullPage: true })
  if (await mobilePage.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)) {
    throw new Error('Mobile cart has horizontal overflow')
  }
  await mobile.close()
  if (consoleErrors.length > 0) throw new Error(`Browser console errors: ${consoleErrors.join('; ')}`)
  console.log('All page, cart, persistence, and mobile checks passed. Screenshots saved.')
} finally {
  await browser.close()
}
