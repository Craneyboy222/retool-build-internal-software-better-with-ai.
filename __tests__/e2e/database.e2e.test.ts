import { chromium, Browser, Page } from 'playwright';

describe('End-to-End Tests', () => {
  let browser: Browser;
  let page: Page;

  beforeAll(async () => {
    browser = await chromium.launch();
    page = await browser.newPage();
  });

  afterAll(async () => {
    await browser.close();
  });

  test('should create a new tool and verify it appears in the list', async () => {
    await page.goto('http://localhost:3000');
    await page.fill('#tool-name', 'E2E Test Tool');
    await page.click('#create-tool');
    const toolName = await page.textContent('.tool-list .tool:last-child .name');
    expect(toolName).toBe('E2E Test Tool');
  });
});