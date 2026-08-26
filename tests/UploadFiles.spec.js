


const {test, expect}=require("@playwright/test")

test("verify file upload",async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/upload")
    await page.locator("#file-upload").setInputFiles(["C:/Users/ADMIN/Documents/Playwright/PLAYWRIGHT/Screenshots/Trace_test.png"])
    //below is for multiple file upload, but this url doesnt support multiple upload, we will use some other site
    //await page.locator("#file-upload").setInputFiles(["C:/Users/ADMIN/Documents/Playwright/PLAYWRIGHT/Screenshots/Trace_test.png", "C:/Users/ADMIN/Documents/Playwright/PLAYWRIGHT/Screenshots/Codegen-two windows.png"])
    await page.waitForTimeout(2000)
    await page.locator("#file-submit").click()
    await page.waitForTimeout(2000);
    //await expect("File Uploader").toBeVisible();
    await expect (page.locator("//h3")).toHaveText("File Uploaded!")
    await expect (page.locator('#uploaded-files')).toContainText("Trace_test.png")
    //await expect (page.locator('#uploaded-files')).toContainText("Codegen-two windows.png")


    await page.goto("https://the-internet.herokuapp.com/upload")
    await page.locator("#file-upload").setInputFiles(["C:/Users/ADMIN/Documents/Playwright/PLAYWRIGHT/Screenshots/Trace_test.png"])
    await page.waitForTimeout(2000);
    await page.locator("#file-upload").setInputFiles([])//here removed attached files
    await page.waitForTimeout(2000);

    //not providing the filename, instead choosing the file from path
    const [fileChooser] = await Promise.all([page.waitForEvent('filechooser'),
    await page.locator("#file-upload").click()])//Playwright doesn’t display the native dialog. 
    //It intercepts the event and lets you set files programmatically.
    await page.waitForTimeout(3000);

    await fileChooser.setFiles(["C:/Users/ADMIN/Documents/Playwright/PLAYWRIGHT/Screenshots/Trace_test.png"]);//here it is selecting file

})
