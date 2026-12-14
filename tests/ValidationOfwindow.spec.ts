import{test}from '../fixtures/auth'
import{windows}from '../pages/multiWindowHandle'

test('validation of drag to drop', async ({auth})=>{
    
    const w = new windows(auth)
    await auth.getByTestId('nav-advanced-elements').click()
    await w.newWindiow(auth.context())
    await w.newTab(auth.context())
    await w.MultiWindow(auth.context())
})
