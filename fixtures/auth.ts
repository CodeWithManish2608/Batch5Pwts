import{test as base, Page, expect}from '@playwright/test'

type Myfixture = {
    auth: any;
}

//pw = test and page. use this import {test}from '@playwright/test'
//custom = testcase and auth use this import{testcase}from '../fixtures/auth'

export const testcase = base.extend<Myfixture>({

    auth: async ({page}, use) =>{

        await page.goto(process.env.BASEURL_QA)
        await page.getByTestId('login-username').fill(process.env.USERNAME_QA)
        await page.locator("//input[@id='login-password']").fill(process.env.PASSWORD_QA)
        await page.getByText('Sign In', {exact: true}).click()

        await use(page)
    }
})