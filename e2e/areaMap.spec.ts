import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.route('https://www.google.com/maps/d/embed**', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<main>Map</main>' }),
  )
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/', { waitUntil: 'domcontentloaded' })
  await page
    .locator('#area iframe')
    .evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await expect(page.locator('#area').getByRole('button')).toBeEnabled()
})

test('the activated area map stays interactive while visible', async ({ page, isMobile }) => {
  const area = page.locator('#area')
  const frame = area.locator('iframe')
  const activate = area.getByRole('button')
  const link = area.getByRole('link', { name: /Open in Google Maps/ })
  const instruction = isMobile ? 'Tap to activate map' : 'Click to activate map'
  await expect(activate).toHaveAccessibleName(instruction)
  await expect(frame).toHaveAttribute('inert', '')
  await expect(link).toHaveAttribute('target', '_blank')

  const point = await frame.evaluate((element) => {
    const rect = element.getBoundingClientRect()
    return { x: rect.left + rect.width / 2, y: rect.bottom - rect.height / 3 }
  })
  if (isMobile) {
    await page.touchscreen.tap(point.x, point.y)
  } else {
    await page.mouse.click(point.x, point.y)
  }
  await expect(activate).toHaveCount(0)
  await expect(frame).not.toHaveAttribute('inert')
  await link.click({ trial: true })

  if (isMobile) {
    await page.touchscreen.tap(4, point.y)
  } else {
    await page.mouse.move(4, point.y)
  }
  await expect(activate).toHaveCount(0)
  await frame.evaluate((element) => {
    window.scrollBy({ top: element.getBoundingClientRect().bottom - 140, behavior: 'instant' })
  })
  await expect(frame).toBeInViewport()
  await expect(activate).toHaveCount(0)

  await page.locator('#faq').evaluate((element) => element.scrollIntoView({ behavior: 'instant' }))
  await expect(activate).toHaveAccessibleName(instruction)
  await expect(frame).toHaveAttribute('inert', '')
  await activate.scrollIntoViewIfNeeded()
  await activate.press('Enter')
  await expect(frame).not.toHaveAttribute('inert')
})

test.describe('Google My Maps language', () => {
  test.use({ locale: 'es-AR' })

  test('uses the browser language without reloading the map on activation', async ({ page }) => {
    const area = page.locator('#area')
    const frame = area.locator('iframe')
    await expect(frame).toHaveAttribute('src', /[?&]hl=es(&|$)/)
    await expect(frame.contentFrame().getByText('Map', { exact: true })).toBeVisible()
    const loads: string[] = []
    page.on('request', (request) => {
      if (request.url().startsWith('https://www.google.com/maps/d/embed')) loads.push(request.url())
    })
    await area.getByRole('button').click()
    await expect(frame).not.toHaveAttribute('inert')
    expect(loads).toEqual([])
  })
})

test('pinch protection is limited to the locked map and allows scrolling', async ({
  page,
  browserName,
}) => {
  test.skip(browserName !== 'chromium', 'Native pinch simulation requires Chromium CDP')
  const session = await page.context().newCDPSession(page)
  const { x, y } = await page.locator('#area iframe').evaluate((element) => {
    const rect = element.getBoundingClientRect()
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
  })
  const zoom = () => page.evaluate(() => window.visualViewport?.scale)
  const top = () => page.evaluate(() => window.scrollY)
  const pinch = (position: number) =>
    session.send('Input.synthesizePinchGesture', {
      x: position,
      y,
      scaleFactor: 1.5,
      gestureSourceType: 'mouse',
    })

  await page.mouse.move(x, y)
  await pinch(x)
  expect(await zoom()).toBe(1)
  const start = await top()
  await page.mouse.wheel(0, 100)
  await expect.poll(top).toBeGreaterThan(start)
  await page.mouse.move(20, y)
  await pinch(20)
  await expect.poll(zoom).toBeGreaterThan(1)
})

test('the map locks when it leaves the zoomed viewport', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'Page scale emulation requires Chromium CDP')
  const frame = page.locator('#area iframe')
  await page.locator('#area').getByRole('button').click()
  const session = await page.context().newCDPSession(page)
  await session.send('Emulation.setPageScaleFactor', { pageScaleFactor: 2 })
  const moveMap = (visiblePixels: number) =>
    frame.evaluate((element, pixels) => {
      const viewport = window.visualViewport!
      const top = element.parentElement!.getBoundingClientRect().top
      window.scrollBy({
        top: top - viewport.offsetTop - viewport.height + pixels,
        behavior: 'instant',
      })
    }, visiblePixels)

  await moveMap(50)
  await expect(frame).not.toHaveAttribute('inert')
  await moveMap(-50)
  await expect(frame).toBeInViewport()
  await expect(frame).toHaveAttribute('inert', '')
})
