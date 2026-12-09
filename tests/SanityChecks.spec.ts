import{test}from '../fixtures/auth'
import{RadioCheckBox}from '../pages/RadioCheckBoxes'
import {textInputs}from '../pages/TextInputs'



test.describe('Sanity Checks on two tests', () => {
    test('Form filling with Test Data', async ({auth})=>{

        const form =new textInputs(auth)
        await form.assertHeading()
        await form.formfilling()
        await form.FourButtons()
    })

    test('radio And CheckBoxes', async({auth})=>{

 
        const x = new RadioCheckBox(auth)
        await x.radio()
        await x.CheckBox()
    })


});

