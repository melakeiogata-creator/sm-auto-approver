const puppeteer = require("puppeteer");

async function autoApprove(url) {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();

  await page.goto("https://spacemarket.com/login", { waitUntil: "networkidle2" });

  await page.type('input[name="user[email]"]', process.env.SM_EMAIL);
  await page.type('input[name="user[password]"]', process.env.SM_PASSWORD);
  await Promise.all([
    page.click('input[type="submit"]'),
    page.waitForNavigation({ waitUntil: "networkidle2" })
  ]);

  await page.goto(url, { waitUntil: "networkidle2" });

  const approveButton = await page.$('button');
  if (approveButton) {
    await approveButton.click();
    await page.waitForTimeout(1000);
  }

  await browser.close();
}

module.exports = { autoApprove };