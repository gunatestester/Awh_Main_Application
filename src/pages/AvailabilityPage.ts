/**
 * @file AvailabilityPage.ts
 * @description
 * Page Object for the Availability & Downtime / Blocked time screen (`/app/availability`).
 */

import { Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AvailabilityPage extends BasePage {
  private readonly pageHeading = "//h2[text()='Upcoming Leaves']";
  private readonly selfToggleButton = "//h2[text()='Downtime / Blocked time']/preceding::button[text()='Self']";
  private readonly adminToggleButton = "//h2[text()='Downtime / Blocked time']/preceding::button[text()='Admin']";
  private readonly todayButton = "//h2[text()='Downtime / Blocked time']/following::button[text()='Today']";
  private readonly dayViewButton = "//h2[text()='Downtime / Blocked time']/following::button[text()='Day']";
  private readonly weekViewButton = "//h2[text()='Downtime / Blocked time']/following::button[text()='Week']";
  private readonly monthViewButton = "//h2[text()='Downtime / Blocked time']/following::button[text()='Month']";
  private readonly blockTimeButton = "//h2[text()='Downtime / Blocked time']/following::button[text()='Block time']";
  private readonly selectEngagementButton = "//h2[text()='Downtime / Blocked time']/following::button[span[text()='Select engagement']]";
  private readonly repeatOptionButton = "//h2[text()='Downtime / Blocked time']/following::button[span[text()='Does not repeat']]";
  private readonly dictateButton = "//h2[text()='Downtime / Blocked time']/following::button[contains(.,'Dictate')]";
  private readonly clearAllButton = "//h2[text()='Weekly availability pattern']/following::button[text()='Clear all']";

  private readonly addPatternSlotTemplate = "//h2[text()='Weekly availability pattern']/following::button[contains(@aria-label,'{0}') and contains(@aria-label,'{1}')]";
  private readonly copyDayPatternTemplate = "//h2[text()='Weekly availability pattern']/following::button[contains(.,'{0}')]//span[text()='⧉']";
  private readonly clearDayPatternTemplate = "//h2[text()='Weekly availability pattern']/following::button[contains(.,'{0}')]//span[text()='✕']";

  private readonly waitForPageLog = 'Waiting for Availability heading to be visible';
  private readonly clickSelfToggleLog = 'Clicking Self availability toggle';
  private readonly clickAdminToggleLog = 'Clicking Admin availability toggle';
  private readonly clickTodayLog = 'Clicking Today button on Availability';
  private readonly clickDayViewLog = 'Clicking Day view on Availability';
  private readonly clickWeekViewLog = 'Clicking Week view on Availability';
  private readonly clickMonthViewLog = 'Clicking Month view on Availability';
  private readonly clickBlockTimeLog = 'Clicking Block time button';
  private readonly clickSelectEngagementLog = 'Clicking Select engagement dropdown';
  private readonly clickRepeatOptionLog = 'Clicking repeat option dropdown';
  private readonly clickDictateLog = 'Clicking Dictate button on Availability';
  private readonly clickAddPatternLog = 'Clicking Add button on Weekly availability pattern';
  private readonly clickClearAllLog = 'Clicking Clear all button on Weekly availability pattern';
  private readonly clickCopyDayPatternLog = 'Clicking copy pattern for weekday';
  private readonly clickClearDayPatternLog = 'Clicking clear pattern for weekday';

  constructor(page: Page) {
    super(page);
  }

  async waitForPage(): Promise<void> {
    await this.waitForElementToBeVisible(this.pageHeading, this.waitForPageLog);
  }

  async clickSelfToggle(): Promise<void> {
    await this.clickOnElement(this.selfToggleButton, this.clickSelfToggleLog);
  }

  async clickAdminToggle(): Promise<void> {
    await this.clickOnElement(this.adminToggleButton, this.clickAdminToggleLog);
  }

  async clickToday(): Promise<void> {
    await this.clickOnElement(this.todayButton, this.clickTodayLog);
  }

  async clickDayView(): Promise<void> {
    await this.clickOnElement(this.dayViewButton, this.clickDayViewLog);
  }

  async clickWeekView(): Promise<void> {
    await this.clickOnElement(this.weekViewButton, this.clickWeekViewLog);
  }

  async clickMonthView(): Promise<void> {
    await this.clickOnElement(this.monthViewButton, this.clickMonthViewLog);
  }

  async clickBlockTime(): Promise<void> {
    await this.clickOnElement(this.blockTimeButton, this.clickBlockTimeLog);
  }

  async clickSelectEngagement(): Promise<void> {
    await this.clickOnElement(this.selectEngagementButton, this.clickSelectEngagementLog);
  }

  async clickRepeatOption(): Promise<void> {
    await this.clickOnElement(this.repeatOptionButton, this.clickRepeatOptionLog);
  }

  async clickDictate(): Promise<void> {
    await this.clickOnElement(this.dictateButton, this.clickDictateLog);
  }

  async clickCopyDayPattern(dayName: string): Promise<void> {
    await this.clickDynamicRecordAction(this.copyDayPatternTemplate, this.clickCopyDayPatternLog, dayName);
  }

  async clickClearDayPattern(dayName: string): Promise<void> {
    await this.clickDynamicRecordAction(this.clearDayPatternTemplate, this.clickClearDayPatternLog, dayName);
  }

  async clickAddPatternSlot(dayName: string, timeRange: string): Promise<void> {
    await this.clickDynamicRecordAction(this.addPatternSlotTemplate, this.clickAddPatternLog, dayName, timeRange);
  }

  async clickClearAll(): Promise<void> {
    await this.clickOnElement(this.clearAllButton, this.clickClearAllLog);
  }
}
