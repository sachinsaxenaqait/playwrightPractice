import { test, expect } from '@playwright/test'

let context;
let page;
let page1;
const timeoutMs = 180000;

async function getActivityIdsFromPage(targetPage) {
    await targetPage.locator('a[data-testid="activity-link"]').first().waitFor({ state: 'visible', timeout: timeoutMs });

    const activityLinks = targetPage.locator('a[data-testid="activity-link"]');
    const count = await activityLinks.count();
    const activityIds = [];

    for (let i = 0; i < count; i++) {
        const link = activityLinks.nth(i);
        const activityId = await link.evaluate((element) => {
            const attributeNames = [
                'data-activity-id',
                'data-activityId',
                'data-asset-id',
                'data-assetId',
                'data-id',
                'id',
            ];

            for (const attributeName of attributeNames) {
                const value = element.getAttribute(attributeName);
                if (value) {
                    return value;
                }
            }

            const href = element.getAttribute('href') || '';
            const hrefMatch = href.match(/(?:activityId|activity_id|activityid)=([^&]+)/i);
            if (hrefMatch) {
                return hrefMatch[1];
            }

            return '';
        });

        if (activityId) {
            activityIds.push({ activityId });
        }
    }

    return activityIds;
}

test.beforeAll('Launch Teacher and apply Assignments filter', async ({ browser }) => {
    test.setTimeout(timeoutMs);

    context = await browser.newContext()
    page = await context.newPage()

    await page.goto('https://nglsync.cengage.com/rostering/Account/LogOn?DistrictLoginCode=KDNO');
    await page.getByRole('button', { name: 'Continue' }).click();
    await page.getByRole('textbox', { name: 'Email or Username' }).click();
    await page.getByRole('textbox', { name: 'Email or Username' }).fill('teacher31@qait.com');
    await page.getByRole('button', { name: 'NEXT' }).click();
    await page.getByRole('textbox', { name: 'Password' }).fill('password');
    await page.getByRole('button', { name: 'SIGN IN' }).click();
    await page.waitForURL('https://nglsync.cengage.com/rostering/MyCourses/View', { timeout: timeoutMs })
    await expect(page.getByText('Course Key: XPPNDX7G4LX6')).toBeVisible({ timeout: timeoutMs });
    [page1] = await Promise.all(
        [
            context.waitForEvent('page'), page.getByRole('link', { name: 'Launch MTS_CQA-165075_16July_26 course' }).click()
        ]
    )
    await expect(page1).toHaveURL(/explore\.cengage\.com\/course/, {
        timeout: timeoutMs,
    });
    await expect(page1.getByTestId('navTabsWrapper').getByRole('link', { name: 'Content' })).toBeVisible({ timeout: timeoutMs });
    await page1.getByTestId('navTabsWrapper').getByRole('link', { name: 'Content' }).click();
    await expect(page1.getByText('Assessment')).toBeVisible({ timeout: timeoutMs });
    await page1.locator('div:nth-child(2) > div > .css-1y4sepm-StyledContainerComponent > .css-1yju55m-StyledLabelComponent > .css-12l6byt-StyledFakeInput-DisplayInputStyles-buildDisplayInputFocusStyles').first().click();
    await page1.getByTestId('tree-toggle').click();
})

test('Get all activity IDs from expanded assets', async () => {
    test.setTimeout(timeoutMs);

    const activityIds = await getActivityIdsFromPage(page1);
    console.log('Collected activity IDs:', JSON.stringify(activityIds, null, 2));

    expect(activityIds.length).toBeGreaterThan(0);
    console.log(`Total activity IDs found: ${activityIds.length}`);
});

