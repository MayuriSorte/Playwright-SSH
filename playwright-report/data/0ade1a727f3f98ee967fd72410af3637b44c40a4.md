# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Test1.spec.js >> My second Program
- Location: tests\Test1.spec.js:10:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 100
Received: 12
```

# Test source

```ts
  1  | 
  2  | 
  3  | const {test, expect}=require ('@playwright/test')  
  4  | 
  5  | test("My first Program", async function({page})
  6  | {
  7  |  expect(12).toBe(12)
  8  | }
  9  | )
  10 | test("My second Program", async function({page})
  11 | {
> 12 |     expect(12).toBe(100)
     |                ^ Error: expect(received).toBe(expected) // Object.is equality
  13 | })
  14 | test.skip("My third Program", async function({page})
  15 | {
  16 |     expect(2.0).toBe(2.0)
  17 | })
  18 | test("My Fourth Test",async function({page}){
  19 | 
  20 |     expect ("Mayuri Sorte").toContain("Mayuri")
  21 | })
  22 | 
  23 | 
  24 | 
  25 | //require is used to include modules
  26 | //test function is used to declare the test
  27 | //Expect is used to write assertion
  28 | //Async - In order to handle promises, we will use Async and await
  29 | //function() - anonymous function
  30 | //page is a fixture used in function(), using this page, we can start automating web applications
```