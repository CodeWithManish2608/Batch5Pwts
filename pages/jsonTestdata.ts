import{Page}from '@playwright/test'
import data from '../testData/data.json'

export class useJson{
    constructor(private page:Page){}


    async jsonDataSet(){


        for(const userData of data )
        {
            const firstName = this.page.getByTestId('first-name')
            const lastName =  this.page.getByPlaceholder('Enter your last name')
            const emailAddress = this.page.getByTestId('email')
            const Password = this.page.locator('#password')
            const Feedback = this.page.getByRole('textbox', { name: 'Feedback' })
            const SubmitButton =  this.page.getByTestId('submit-btn').first()

            await firstName.fill(userData.firstName)
            await lastName.fill(userData.lastName)
            await emailAddress.fill(userData.email)
            await Password.fill(userData.password)
            await Feedback.fill(userData.feedback)
            await SubmitButton.click()

        }

    }
    

}