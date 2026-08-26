# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Test3.spec.js >> My second Program
- Location: tests\Test3.spec.js:8:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 100
Received: 12
```

# Test source

```ts
  1  | const {test, expect}=require ('@playwright/test')  
  2  | 
  3  | test("My first Program", async function({page})
  4  | {
  5  |  expect(12).toBe(12)
  6  | }
  7  | )
  8  | test("My second Program", async function({page})
  9  | {
> 10 |     expect(12).toBe(100)
     |                ^ Error: expect(received).toBe(expected) // Object.is equality
  11 | })
  12 | test("My third Program", async function({page})
  13 | {
  14 |     expect(2.0).toBe(2.0)
  15 | })
  16 | test("My Fourth Test",async function({page}){
  17 | 
  18 |     expect ("Mayuri Sorte").toContain("Mayuri")
  19 | })
  20 | 
  21 | test("My Fifth Test",async function({page}){
  22 | 
  23 |     expect (true).toBeTruthy()
  24 | })
  25 | 
  26 | test("My Sixth Test",async function({page}){
  27 | 
  28 |     expect (false).toBeFalsy()
  29 | })
  30 | 
  31 | test("My Seventh Test",async function({page}){
  32 | 
  33 |     expect ("Mayuri Sorte".includes("Mayuri")).toBeFalsy()
  34 | })
  35 | 
  36 | test("My Eight Test",async function({page}){
  37 | 
  38 |     expect ("Mayuri Sorte".includes("Mayuri")).toBeTruthy()
  39 | })
```