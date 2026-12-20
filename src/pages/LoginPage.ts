/**
 * @file LoginPage.ts
 * @description
 * Blueprint Page Object for the Login screen, extending {@link BasePage}.
 * Replace the placeholder selectors below with the target application's actual locators.
 */

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  private readonly usernameInput = "//label[text()='Work email']/following::input[@placeholder='you@awhclinics.in']";
  private readonly passwordInput = "//label[text()='Password']/following::input[@placeholder='Enter your password']";
  private readonly loginButton = "//button[@type='submit' and text()='Sign in']";
  private readonly showPasswordButton = "//label[text()='Password']/following::button[@aria-label='Show password']";
  private readonly keepMeSignedInCheckbox = "//span[text()='Keep me signed in']/ancestor::label//input[@type='checkbox']";
  private readonly forgotPasswordButton = "//button[text()='Forgot password?']";
  private readonly contactItHelpdeskButton = "//button[text()='Contact IT helpdesk']";
  private readonly errorMessage = "//*[@role='alert']";
  private readonly appHeader = "//header[@class='app-header']";

  private readonly navigateToLoginLog = 'Navigating to Login page';
  private readonly waitForLoginFormLog = 'Waiting for login form to be visible';
  private readonly enterUsernameLog = 'Entering username';
  private readonly enterPasswordLog = 'Entering password';
  private readonly clickLoginLog = 'Clicking login button';
  private readonly clickShowPasswordLog = 'Clicking Show password toggle button';
  private readonly clickKeepMeSignedInLog = 'Clicking Keep me signed in checkbox';
  private readonly clickForgotPasswordLog = 'Clicking Forgot password button';
  private readonly clickContactItHelpdeskLog = 'Clicking Contact IT helpdesk button';
  private readonly verifyErrorLog = 'Verifying login error alert visibility';
  private readonly readErrorLog = 'Reading login error message';
  private readonly waitForAppHeaderLog = 'Waiting for post-login application header';
  private readonly readAppHeaderLog = 'Reading post-login application header';

  constructor(page: Page) {
    super(page);
}

  /**
   * Navigates to the given login URL and waits for the form to render.
   */
  async open(url: string): Promise<void> {
    await this.navigateTo(url, this.navigateToLoginLog);
    await this.waitForElementToBeVisible(this.usernameInput, this.waitForLoginFormLog);
  }

  /**
   * Enters the username/email value.
   */
  async enterUsername(username: string): Promise<void> {
    await this.enterValueForInputElement(this.usernameInput, username, this.enterUsernameLog);
  }

  /**
   * Enters the password value.
   */
  async enterPassword(password: string): Promise<void> {
    await this.enterValueForInputElement(this.passwordInput, password, this.enterPasswordLog);
  }

  /**
   * Clicks the login submit button.
   */
  async clickLogin(): Promise<void> {
    await this.clickOnElement(this.loginButton, this.clickLoginLog);
  }

  async togglePasswordVisibility(): Promise<void> {
    await this.clickOnElement(this.showPasswordButton, this.clickShowPasswordLog);
  }

  async clickKeepMeSignedIn(): Promise<void> {
    await this.clickOnElement(this.keepMeSignedInCheckbox, this.clickKeepMeSignedInLog);
  }

  async clickForgotPassword(): Promise<void> {
    await this.clickOnElement(this.forgotPasswordButton, this.clickForgotPasswordLog);
  }

  async clickContactItHelpdesk(): Promise<void> {
    await this.clickOnElement(this.contactItHelpdeskButton, this.clickContactItHelpdeskLog);
  }

  /**
   * Returns true when the login error alert is visible.
   */
  async isErrorVisible(): Promise<boolean> {
    return this.isElementVisible(this.errorMessage, this.verifyErrorLog);
  }

  /**
   * Reads the text of the login error alert.
   */
  async getErrorMessage(): Promise<string> {
    return this.getElementText(this.errorMessage, this.readErrorLog);
  }

  /**
   * Waits for the post-login application header to be visible.
   */
  async waitForAppHeader(): Promise<void> {
    await this.waitForElementToBeVisible(this.appHeader, this.waitForAppHeaderLog);
  }

  /**
   * Reads the post-login application header text for role/user verification.
   */
  async getAppHeaderText(): Promise<string> {
    return this.getElementText(this.appHeader, this.readAppHeaderLog);
  }
}
