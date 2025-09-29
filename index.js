require("dotenv").config();
const { autoApprove } = require("./puppeteer");

(async () => {
  try {
    const url = process.env.APPROVAL_URL;
    if (!url) throw new Error("APPROVAL_URL not set.");
    await autoApprove(url);
    console.log("✅ 承認完了");
  } catch (e) {
    console.error("❌ エラー:", e);
  }
})();