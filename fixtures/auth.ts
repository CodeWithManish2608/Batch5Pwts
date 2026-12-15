import{test as base, Page, expect}from '@playwright/test'

type Myfixture = {
    auth: any;
}

export const testcase = base.extend<Myfixture>({

    auth: async ({page}, use) =>{

        await page.goto(process.env.BASEURL_QA)
        await page.getByTestId('login-username').fill(process.env.USERNAME_QA)
        await page.locator("//input[@id='login-password']").fill(process.env.PASSWORD_QA)
        await page.getByText('Sign In', {exact: true}).click()

        await use(page)
    }
})