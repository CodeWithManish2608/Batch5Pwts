import{Page, Locator}from '@playwright/test'

export class helper{
    constructor(private page :Page){}

    async write(x:Locator, value: string)
    {
        await x.fill(value)
        console.log(value + " is filled in input field " )
    }

    async click(x: Locator)
        {
            console.log('Clicking')
            await x.click()
            console.log('Clicked')
        }

    async TakeScreenshot(name: string)
    {
        await this.page.screenshot({
            path: `screenshots/${name}.png`,
           fullPage: false
        })
    }
}