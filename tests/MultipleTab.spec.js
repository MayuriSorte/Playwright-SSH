const { test , expect }=require("@playwright/test")

test("Verify Multiple Tabs",async({browser})=>
    
    {
    const Context=await browser.newContext()
    const page=await Context.newPage();

    await page.goto("https://freelance-learn-automation.vercel.app/login")


    const [newPage]=await Promise.all
    (
    [ 
        Context.waitForEvent("page"),
        page.locator("//a[contains(@href,'facebook')]").first().click()
       
    ]
    )
       await newPage.waitForTimeout(4000)

       await newPage.locator("(//input[@name='email'])[2]").type("mayurirao15@gmail.com")

       await newPage.waitForTimeout(6000)

       await newPage.close()

       await page.locator("//input[@name='email1']").fill("mayurirao15@gmail.com")
        
       await page.waitForTimeout(6000)
       
    }) 