import { testcase } from '../fixtures/auth';
import {helper}from '../utils/uiHelper'


testcase('Validation of form and use UI helper', async ({ auth }) => {



        
        const help = new helper(auth)

        const firstName = auth.getByTestId('first-name')
        const lastName =  auth.getByPlaceholder('Enter your last name')
        const emailAddress =auth.getByTestId('email')
        const Password = auth.locator('#password')
        const Feedback = auth.getByRole('textbox', { name: 'Feedback' })
        const SubmitButton =  auth.getByTestId('submit-btn').first()

        await help.write(firstName, "John")
        await help.write(lastName, "smith")
        await help.write(emailAddress, "john@test.com")
        await help.write(Password, "Hello@123")
        await help.write(Feedback, "I am good")

        await help.click(SubmitButton)
        await help.TakeScreenshot('Form Submitted')

});

