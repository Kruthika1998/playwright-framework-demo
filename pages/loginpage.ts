import {Page,Locator} from '@playwright/test';

export class LoginPage{

readonly page:Page;

readonly username :Locator;
readonly password: Locator;
readonly loginbutton:Locator;
readonly newUserButton:Locator;
readonly errorMessage:Locator;
readonly UserNamevalue:Locator;
readonly logoutButton:Locator;


constructor (page: Page)
{

    this.page =page;
    this.username = page.locator(".userName");
    this.password = page.locator("#password");
    this.loginbutton= page.locator("#login");
    this.newUserButton=page.locator("#newUser");
    this.errorMessage=page.locator("#name");
    this.UserNamevalue=page.locator("#userName-value");
    this.logoutButton=page.locator("#submit");

}

async navigateToLoginPage{

    await this.page.goto("https://demoqa.com/forms");

}
async enterUsername(username: string){
    await this.username.fill(username);
}

async enterPassword(password:string){

    await this.password.fill(password);
}
async clickloginbutton(){
    await this.loginbutton.click();
}

async LoginPage(username: string, password: string){

    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickloginbutton();

}
async clicknewuser(){
    await this.newUserButton.click();
}


}