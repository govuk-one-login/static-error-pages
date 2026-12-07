import puppeteer from "puppeteer";
import { AxePuppeteer } from "@axe-core/puppeteer";
import { createHtmlReport } from "axe-html-reporter";

describe("Google", () => {
  let browser, page;

  beforeAll(async () => {
    browser = await puppeteer.launch({
      args: process.env.CI ? ["--no-sandbox", "--disable-setuid-sandbox"] : [],
    });
    page = await browser.newPage();
    await page.goto("http://localhost:9000");
  });

  afterAll(() => browser.close());

  it("should pass accessibility tests", async () => {
    const results = await new AxePuppeteer(page).analyze();
    createHtmlReport({ results });
    expect(results.violations.length).toBe(0);
  });
});
