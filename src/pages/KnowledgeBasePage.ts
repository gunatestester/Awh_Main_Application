/**
 * @file KnowledgeBasePage.ts
 * @description
 * Page Object for the Knowledge base screen and its sub-tabs with context-anchored locators.
 */

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class KnowledgeBasePage extends BasePage {
  private readonly pageHeading = "//h1[text()='Knowledge base']";
  private readonly addArticleButton = "//h1[text()='Knowledge base']/following::button[text()='Add article']";
  private readonly searchInput = "//h1[text()='Knowledge base']/following::input[@placeholder='Search the knowledge base…']";
  private readonly allTopicsTab = "//h1[text()='Knowledge base']/following::button[text()='All topics']";
  private readonly adminGuidesTab = "//h1[text()='Knowledge base']/following::button[text()='Admin guides']";
  private readonly roleWorkspaceGuidesTab = "//h1[text()='Knowledge base']/following::button[text()='Role workspace guides']";
  private readonly faqsTab = "//h1[text()='Knowledge base']/following::button[text()='FAQs']";
  private readonly articleTitleInput = "//*[@role='dialog']//label[contains(text(),'Article title')]/following-sibling::span//input";
  private readonly articleContentTextarea = "//*[@role='dialog']//label[contains(text(),'Article content')]/following-sibling::span//textarea";
  private readonly publishArticleButton = "//*[@role='dialog']//button[text()='Publish article']";
  private readonly cancelArticleButton = "//*[@role='dialog']//button[text()='Cancel']";

  private readonly waitForPageLog = 'Waiting for Knowledge base heading to be visible';
  private readonly clickAddArticleLog = 'Clicking Add article button';
  private readonly enterSearchQueryLog = 'Entering knowledge base search query';
  private readonly clickAllTopicsLog = 'Clicking All topics tab';
  private readonly clickAdminGuidesLog = 'Clicking Admin guides tab';
  private readonly clickRoleWorkspaceGuidesLog = 'Clicking Role workspace guides tab';
  private readonly clickFaqsLog = 'Clicking FAQs tab';
  private readonly enterArticleTitleLog = 'Entering article title in Add article modal';
  private readonly enterArticleContentLog = 'Entering article content in Add article modal';
  private readonly clickPublishArticleLog = 'Clicking Publish article button';
  private readonly clickCancelArticleLog = 'Clicking Cancel button in Add article modal';

  constructor(page: Page) {
    super(page);
}

  async waitForPage(): Promise<void> {
    await this.waitForElementToBeVisible(this.pageHeading, this.waitForPageLog);
  }

  async clickAddArticle(): Promise<void> {
    await this.clickOnElement(this.addArticleButton, this.clickAddArticleLog);
  }

  async enterSearchQuery(query: string): Promise<void> {
    await this.enterValueForInputElement(this.searchInput, query, this.enterSearchQueryLog);
  }

  async clickAllTopicsTab(): Promise<void> {
    await this.clickOnElement(this.allTopicsTab, this.clickAllTopicsLog);
  }

  async clickAdminGuidesTab(): Promise<void> {
    await this.clickOnElement(this.adminGuidesTab, this.clickAdminGuidesLog);
  }

  async clickRoleWorkspaceGuidesTab(): Promise<void> {
    await this.clickOnElement(this.roleWorkspaceGuidesTab, this.clickRoleWorkspaceGuidesLog);
  }

  async clickFaqsTab(): Promise<void> {
    await this.clickOnElement(this.faqsTab, this.clickFaqsLog);
  }

  async enterArticleTitle(title: string): Promise<void> {
    await this.enterValueForInputElement(this.articleTitleInput, title, this.enterArticleTitleLog);
  }

  async enterArticleContent(content: string): Promise<void> {
    await this.enterValueForInputElement(this.articleContentTextarea, content, this.enterArticleContentLog);
  }

  async clickPublishArticle(): Promise<void> {
    await this.clickOnElement(this.publishArticleButton, this.clickPublishArticleLog);
  }

  async clickCancelArticle(): Promise<void> {
    await this.clickOnElement(this.cancelArticleButton, this.clickCancelArticleLog);
  }
}
