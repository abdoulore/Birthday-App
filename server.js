require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");
const startCron = require("./cron/birthdayCron");

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();

    startCron();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (err) {
    console.error("Server failed to start:", err.message);
    process.exit(1);
  }
};

startServer();