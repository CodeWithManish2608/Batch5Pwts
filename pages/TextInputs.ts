import{Page, expect}from '@playwright/test'
import{faker}from '@faker-js/faker'

export class textInputs{
    constructor(private page : Page){}

    async assertHeading()
    {
        const heading = this.page.getByRole('heading', {name: 'Basic Elements'});
        //await heading.waitFor({state: 'visible'})
        console.log( await heading.textContent());
        await expect(heading).toBeVisible()
        await expect(heading).toHaveText('Basic Elements')
    }

    async formfilling()
    {
        const firstName = this.page.getByTestId('first-name')
        const lastName =  this.page.getByPlaceholder('Enter your last name')
        const emailAddress = this.page.getByTestId('email')
        const Password = this.page.locator('#password')
        const Feedback = this.page.getByRole('textbox', { name: 'Feedback' })
        const SubmitButton =  this.page.getByTestId('submit-btn').first()

        const TestfirstName = faker.person.firstName()
        const TestLastName = faker.person.lastName()
        const TestEmail = faker.internet.email()
        const TestPassword = faker.internet.password()
        const TestFeedback = faker.airline.flightNumber()


        await firstName.fill(TestfirstName)
        await lastName.fill(TestLastName)
        await emailAddress.fill(TestEmail)
        await Password.fill(TestPassword)
        await Feedback.fill(TestFeedback)
        await SubmitButton.click()


    }

  

    async FourButtons()
    {
       
        const submitBtn = this.page.locator('#submit-btn')
        await submitBtn.last().click();

        const saveBtn = this.page.getByTestId('save-btn')
        await saveBtn.click();
    
        //await saveBtn.nth(1).click()


    }


}