const { test, expect}=require ("@playwright/test")
test.use({viewport:{width:1536,height:864}})
test("Verify Mouse Hover", async ({page})=>
    {

await page.goto("https://playwright.dev/")
await page.getByRole("button",["name","Node.js"]).first().hover({ force: true });

await page.locator("//a[@class='dropdown__link undefined dropdown__link--active']").first().click({modifiers:['Control'],position:{x:90 ,y:25},scroll:'auto'});//opening in new tab

await page.waitForTimeout(2000)

await page.locator("//a[normalize-space()='Get started']").click({modifiers:['Control']});//opening in new tab

//await page.waitForTimeout(2000)
//await page.getByRole('link', {name:'Get started'}).click();// also a correct path to click on get started link
await page.waitForTimeout(3000)


}
) 