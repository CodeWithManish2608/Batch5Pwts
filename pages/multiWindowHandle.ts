import{Page, BrowserContext, expect}from '@playwright/test'

export class windows{
    constructor(private page:Page){}

    async newWindiow(context: BrowserContext)
    {
        //id popup-heading

        const [newWindow] = await Promise.all([
            context.waitForEvent('page'),
            this.page.getByTestId('open-window-btn').click()
        ]);
        const headingWindow = newWindow.locator('#popup-heading')
        console.log(await headingWindow.innerText());

        await newWindow.close()
    }

    async newTab(context: BrowserContext)
    {
        const [newTab] =await Promise.all([
            context.waitForEvent('page'),
            this.page.getByTestId('open-tab-btn').click()
        ])

        const headingTab = newTab.locator('#tab-heading')
         console.log(await headingTab.innerText());

         await newTab.close()
    }


    async MultiWindow(context: BrowserContext)
    {
        await this.page.getByTestId('open-multi-windows-btn').click()

        await expect.poll(async ()=> (context.pages()).length).toBe(4)

        const pages = context.pages()
        for(let i=0; i<pages.length; i++)
        {
            const x =pages[i]
            console.log(await x.title())
        }


    }
}