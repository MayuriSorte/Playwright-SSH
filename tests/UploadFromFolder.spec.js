const {test, expect}=require("@playwright/test")

test("verify file upload",async({page})=>{


    await page.goto("https://the-internet.herokuapp.com/upload")
    await page.locator("#file-upload").setInputFiles("./Upload/Trace_test.png")
    await page.waitForTimeout(2000)
    await page.locator("#file-submit").click()
    await page.waitForTimeout(2000);
    await  expect (page.locator("//h3")).toHaveText("File Uploaded!")


})