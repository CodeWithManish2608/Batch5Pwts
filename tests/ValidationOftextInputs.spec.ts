import { test } from '../fixtures/auth';
import {textInputs}from '../pages/TextInputs'


test('Validation of URL', async ({ auth }) => {



  const x = new textInputs(auth)
  //await x.assertHeading()
  await x.formfilling()
  //await x.FourButtons()

});
