const {test,expect} = require("@playwright/test");
const { log } = require("console");

test("Verify application title",async function({page})
{

    await page.goto("https://www.google.com/")
     const Url=await page.url()// it will give the url of google .com(to capture the url)

     console.log("URL of page: "+" " +Url);

     const title=await page.title()
     console.log("Title of page: " + " "+title);
     
     await expect(page).toHaveTitle("Google")// it will do the assertion
     //await expect(page).toHaveTitle("Yahoo")//it will do the assertion, 
     //intentionally written yahoo here to check the result
     // here expected was "yahoo" but Received "Google"
} 

)