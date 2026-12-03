import{test}from '@playwright/test'
import{login}from '../pages/Login'
import{iframe}from '../pages/iframe'

test('verify the iframe content', async ({page})=>{


    const auth = new login(page)
    await auth.doLogin()

    const  frames = new iframe(page)
    await frames.OuterIframe()
    await frames.NestedIframe()


})