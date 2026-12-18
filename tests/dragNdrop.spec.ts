import{testcase}from '../fixtures/auth'
import{dragNdrop}from '../pages/dragNdrop'

testcase('validation of drag to drop', async ({auth})=>{
    
    const d = new dragNdrop(auth)
    await d.dragTodrop()

})
