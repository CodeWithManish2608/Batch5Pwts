// import{Page}from '@playwright/test'
// import{basePage}from '../pages/basePage'


// export class login extends basePage{
//   //  constructor(public page: Page){}

//     async doLogin()
//     {

//         interface LoginData {
//             username: string;
//             password:string;

//         }
//         const loginUser : LoginData ={
           
//             username: 'Admin',
//             password: 'Hello@123'
//         }


        
//         await this.page.getByTestId('login-username').fill(loginUser.username)
//         await this.page.locator("//input[@id='login-password']").fill(loginUser.password)
//         await this.page.getByText('Sign In', {exact: true}).click()


//     }
// }