import { test, expect } from '@playwright/test'

test('Handling Multiple Tabs', async ({ browser }) => {

    const context = await browser.newContext()
    const page = await context.newPage()
    await page.goto('https://the-internet.herokuapp.com/windows')

    const [page2] = await Promise.all(
        [

            context.waitForEvent('page'), page.getByRole('link', { name: 'Click Here' }).click()
        ]
    )

    await expect(page2).toHaveURL('https://the-internet.herokuapp.com/windows/new1') // changed URL to make TC failed.
    await expect(page.getByText('Opening a new window')).toBeVisible()

})

