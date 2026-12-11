import {test}from '../fixtures/auth'
import{useJson} from '../pages/jsonTestdata'

test('Validation of form using json Test data', async ({auth})=>{

    const x = new useJson(auth)
    await x.jsonDataSet()
})