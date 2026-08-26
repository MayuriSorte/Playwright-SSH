const{ test, expect}=require("@playwright/test");
const { log } = require("console");
//test.use({viewport:{width:1536,height:864}})
test("Verify dropdown",async ({page})=>
{
 await page.goto("https://freelance-learn-automation.vercel.app/signup")
 await page.locator("#state").selectOption({label:"Maharashtra"})
 await page.waitForTimeout(1000)
 await page.locator("#state").selectOption({value:"Meghalaya"})
 await page.waitForTimeout(1000)
 await page.locator("#state").selectOption({index:9})

 
 await page.waitForTimeout(1000)
 
/*const States=await page.locator("#state").textContent()
console.log(States);
await expect(States.includes("Karnataka")).toBeTruthy()*/

//$ - gives the elemenet
//$$- gives the array of element

let States=await page.$("#state") // getting the element with id="state from the page.
let AllElements=await States.$$("option") // getting array of elements with tag name "option" from the element States.

let DDstatus=false

for(let i=0;i<AllElements.length;i++){

let Element = AllElements[i]                                  // here I am getting values
let Value=await Element.textContent()                         // getting the text content of the element
console.log("Values from Dropdown using for loop",Value);

if (Value.includes("Assam"))
{
    DDstatus=true
    break
}
}
await expect(DDstatus).toBeTruthy()//loop will continue until it find assam
await page.locator("#hobbies").selectOption(['Swimming','Reading'])
await page.waitForTimeout(5000)
}
)
// I have run the test in testing mode (VS code playwright extension)and using cli command as well, its woking. 