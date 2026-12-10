import{Page, Locator}from '@playwright/test'

export class helper{
    constructor(private page :Page){}

    async write(x:Locator, value: string)
    {
        await x.fill(value)
        console.log(value + " is filled in input field " + x)
    }

    async click(x: Locator)
        {
            console.log('Clicking')
            await x.click()
            console.log('Clicked')
        }
}