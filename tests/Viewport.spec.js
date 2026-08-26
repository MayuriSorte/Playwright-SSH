const { test, expect } = require("@playwright/test");
test.use({viewport:{width:1536,height:864}})
test("Login to application",async function({page})

{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")})