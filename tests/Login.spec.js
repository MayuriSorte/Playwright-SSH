const { test, expect } = require("@playwright/test");
test.use({viewport:{width:1536,height:864}})
test("Login to application",async function({page})

{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    const url=await page.url()
    //console.log("URL of page"+" "+ "url");
    console.log("URL of page",url);

    await page.getByPlaceholder("Username").type("Admin",{delay:100})//by placeholder method directly, delay i have given coz i want to type it little , than system does

    await page.locator("input[name='password']").type("admin123",{delay:100})//css selectors path, delay i have given coz i want to type it little , than system does
    
    await page.locator("//button[@type='submit']").click()//login button

    //await page.waitForTimeout(3000)//its not recommended but just to check for ourself, i am doing it

    //await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index")// i need to verify whether i am able to login successfully
    
    await expect(page).toHaveURL(/dashboard/);//dashboard url

    await page.getByAltText("profile picture").first().click(); //clicking on profile picture, 
    //its getting 6 elements for AltText, its asking us where to click, so we have added .first()

    await page.getByText('Logout').click()//direct text available

     //await page.waitForTimeout(3000)//its not recommended but just to check for ourself, i am doing it

    await expect(page).toHaveURL(/login/);

})
