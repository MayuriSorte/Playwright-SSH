const{test,expect}=require("@playwright/test")

test.use({viewport:{width:1536,height:864}})
test("Verify Error Messages", async function({page})
{
await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")

const url=await page.url()
console.log("Url of page:" +" " + url);

await page.locator('[name="username"]').fill("Admin")
await page.getByPlaceholder("password").fill("Admin123")//given wrong password, correct is "admin123"
await page.locator("//button[normalize-space()='Login']").click()//used relative xpath here
//await page.locator("//p[contains(@class.'alert-content-text')]").textContent()
const errormessage = await page.locator("//p[contains(@class,'alert-content-text')]").textContent()
console.log("Error Message is" +" "+ errormessage);


expect(errormessage.includes("Invalid")).toBeTruthy()
expect(errormessage=="Invalid credentials").toBeTruthy()
}
)