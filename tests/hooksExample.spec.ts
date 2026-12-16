import {test}from '@playwright/test'
//Hooks

//beforeAll -> 1st
//beforeEach -> before every test
//afterEach -> after every test
//afterAll -> last

test.beforeAll(()=>{
    console.log('1st')
})
test.beforeEach(()=>{
    console.log('before each every test')
})
test.afterEach(()=>{
    console.log('after each every test')
})
test.afterAll(()=>{
    console.log('Last')
})


test('basic test', async({page})=>{
    console.log('TC001')
})
test('smoke test', async({page})=>{
    console.log('TC002')
})