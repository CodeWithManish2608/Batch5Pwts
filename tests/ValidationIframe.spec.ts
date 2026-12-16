import{testcase}from '../fixtures/auth'
import{iframe}from '../pages/iframe'

testcase('verify the iframe content', async ({auth})=>{

    const  frames = new iframe(auth)
    await frames.OuterIframe()
    await frames.NestedIframe()


})