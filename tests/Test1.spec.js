

const {test, expect}=require ('@playwright/test')  

test("My first Program", async function({page})
{
 expect(12).toBe(12)
}
)
test("My second Program", async function({page})
{
    expect(12).toBe(100)
})
test.skip("My third Program", async function({page})
{
    expect(2.0).toBe(2.0)
})
test("My Fourth Test",async function({page}){

    expect ("Mayuri Sorte").toContain("Mayuri")
})



//require is used to include modules
//test function is used to declare the test
//Expect is used to write assertion
//Async - In order to handle promises, we will use Async and await
//function() - anonymous function
//page is a fixture used in function(), using this page, we can start automating web applications