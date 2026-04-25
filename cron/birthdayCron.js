const cron = require("node-cron");
const { checkBirthdaysAndSend } = require("../services/birthdayService");

const startCron = () => {
  cron.schedule("0 7 * * *", async () => {
    console.log("[CRON] Running birthday check...");
    await checkBirthdaysAndSend();
  });
};

module.exports = startCron;