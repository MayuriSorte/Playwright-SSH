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
test("My third Program", async function({page})
{
    expect(2.0).toBe(2.0)
})
test("My Fourth Test",async function({page}){

    expect ("Mayuri Sorte").toContain("Mayuri")
})

test("My Fifth Test",async function({page}){

    expect (true).toBeTruthy()
})

test("My Sixth Test",async function({page}){

    expect (false).toBeFalsy()
})

test("My Seventh Test",async function({page}){

    expect ("Mayuri Sorte".includes("Mayuri")).toBeFalsy()
})

test("My Eight Test",async function({page}){

    expect ("Mayuri Sorte".includes("Mayuri")).toBeTruthy()
})