import{Page, expect}from '@playwright/test'

export class iframe{
    constructor(private page:Page){}

    async OuterIframe()
    {
        const page = this.page 
        await page.getByTestId('nav-advanced-elements').click()

        const frame = page.frameLocator('#iframe-section') //master line for Iframe

        await frame.getByTestId('iframe-input').fill('Hello World')

        const iframeSubmitButton =  frame.getByTestId('iframe-submit')
        await iframeSubmitButton.scrollIntoViewIfNeeded()
        await iframeSubmitButton.click()
        const msg = frame.getByTestId('iframe-message')

        await expect(msg).toContainText('Submitted')
        
    }

    async NestedIframe()
    {
        const page = this.page 
        const parentFrame = page.frameLocator('#parent-iframe')
        const childFrame = parentFrame.frameLocator('#child-iframe')

        await childFrame.getByTestId('child-iframe-input').fill('Hello TS')
        await childFrame.locator('#child-iframe-submit').click()
    }


}