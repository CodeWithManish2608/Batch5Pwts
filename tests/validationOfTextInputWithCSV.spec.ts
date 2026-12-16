import{testcase}from '../fixtures/auth'
import{readCSV}from '../utils/csvReader'
import path from 'path'

const csvData = readCSV(
    path.join(__dirname,'../testData/data1.csv')
)

testcase('Validation of CSV data and generate Allure report', async ({auth})=>{
    testcase.setTimeout(60000)
    for(const userData of csvData )
        {
            const firstName = auth.getByTestId('first-name')
            const lastName =  auth.getByPlaceholder('Enter your last name')
            const emailAddress = auth.getByTestId('email')
            const Password = auth.locator('#password')
            const Feedback = auth.getByRole('textbox', { name: 'Feedback' })
            const SubmitButton =  auth.getByTestId('submit-btn').first()

            await firstName.fill(userData.firstName)
            await lastName.fill(userData.lastName)
            await emailAddress.fill(userData.email)
            await Password.fill(userData.password)
            await Feedback.fill(userData.feedback)
            await SubmitButton.click()

        }

})
