import{test as base, Page, expect}from '@playwright/test'

type Myfixture = {
    auth: any;
}

export const test = base.extend<Myfixture>({

    auth: async ({page}, use) =>{

        await page.goto('https://automationpracticehubapp.netlify.app/')
        await page.getByTestId('login-username').fill('Admin')
        await page.locator("//input[@id='login-password']").fill('Hello@123')
        await page.getByText('Sign In', {exact: true}).click()

        await use(page)
    }
})