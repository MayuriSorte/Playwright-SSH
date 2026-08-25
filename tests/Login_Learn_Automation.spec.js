const { test , expect }=require("@playwright/test");

test("Verify learn automation page login", async ({page})=>
    {

       await page.goto("https://freelance-learn-automation.vercel.app/login")
       
       await page.getByPlaceholder("Enter Email").fill("mayurirao15@gmail.com")
       await page.locator("//input[@name='password1']").type("BeautifulFlowersInRainy#2121")
       await page.waitForTimeout(1000)
       //await page.locator("//button[@type='submit']").click();
       await page.getByRole("button",["name","Login"]).click();
       await page.goto("https://freelance-learn-automation.vercel.app")
       

    })