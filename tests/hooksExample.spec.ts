import {test}from '@playwright/test'  //inbuilt
import{testcase}from '../fixtures/auth' //custom
//Hooks

//beforeAll -> 1st
//beforeEach -> before every test
//afterEach -> after every test
//afterAll -> last

testcase.beforeAll(()=>{
    console.log('1st')
})
testcase.beforeEach(()=>{
    console.log('before each every test')
})
testcase.afterEach(()=>{
    console.log('after each every test')
})
testcase.afterAll(()=>{
    console.log('Last')
})


testcase('basic test', async({auth})=>{
    console.log('TC001')
})
testcase('smoke test', async({auth})=>{
    console.log('TC002')
})