const { test , expect }=require("@playwright/test")
test("Verify Load state",async({page})=>
    {
await page.goto("https://freelance-learn-automation.vercel.app/login")
await page.locator("//a[normalize-space()='New user? Signup']").click()
//await page.getByText("New user? Signup").click()

await page.waitForLoadState("networkidle")
const count =await page.locator("//input[@type='checkbox']").count()
expect(count).toBe(7)
  await page.waitForTimeout(6000)
    })
