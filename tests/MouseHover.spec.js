const { test, expect}=require ("@playwright/test")
test.use({viewport:{width:1536,height:864}})
test("Verify Mouse Hover", async ({page})=>{

await page.goto("https://playwright.dev/")
await page.getByRole("button",["name","Node.js"]).first().hover({ force: true });

await page.locator("//a[@class='dropdown__link undefined dropdown__link--active']").click()

await page.waitForTimeout(3000)

} 
)