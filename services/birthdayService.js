const User = require("../models/user");
const transporter = require("../config/mailer");

/**
 * Birthday Email Template
 */
function getBirthdayEmailHTML(username) {
  return `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="UTF-8" />
    <title>Happy Birthday</title>
  </head>
  <body style="margin:0; padding:0; font-family: Arial, sans-serif; background-color:#f4f4f4;">
    
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f4; padding:20px;">
      <tr>
        <td align="center">

          <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff; border-radius:10px; overflow:hidden; box-shadow:0 4px 10px rgba(0,0,0,0.05);">

            <!-- Header -->
            <tr>
              <td style="background:linear-gradient(135deg, #ff7e5f, #feb47b); padding:30px; text-align:center; color:#ffffff;">
                <h1 style="margin:0; font-size:28px;">🎉 Happy Birthday!</h1>
              </td>
            </tr>

            <!-- Body -->
            <tr>
              <td style="padding:30px; text-align:center;">
                <h2 style="margin:0 0 10px;">Hi ${username},</h2>
                <p style="font-size:16px; color:#555;">
                  Wishing you a day filled with happiness, laughter, and everything you love.
                </p>

                <p style="font-size:16px; color:#555;">
                  May this new year of your life bring success, good health, and endless opportunities.
                </p>

                <div style="margin:25px 0; padding:20px; background:#fff4e6; border-radius:8px;">
                  <strong style="font-size:18px;">🎂 Celebrate yourself today!</strong>
                </div>

                <a href="#" style="
                  display:inline-block;
                  margin-top:10px;
                  padding:12px 25px;
                  background:#ff7e5f;
                  color:#ffffff;
                  text-decoration:none;
                  border-radius:5px;
                  font-weight:bold;
                ">
                  Enjoy Your Day
                </a>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="padding:20px; text-align:center; font-size:12px; color:#999;">
                <p style="margin:0;">Sent with ❤️ from Birthday Reminder App</p>
              </td>
            </tr>

          </table>

        </td>
      </tr>
    </table>

  </body>
  </html>
  `;
}

/**
 * Send email to one user
 */
async function sendBirthdayEmail(user) {
  await transporter.sendMail({
    from: `"Birthday Wishes 🎂" <${process.env.EMAIL_USER}>`,
    to: user.email,
    subject: `🎉 Happy Birthday, ${user.username}!`,
    html: getBirthdayEmailHTML(user.username),
  });

  console.log(`Email sent to ${user.email}`);
}

/**
 * Find today's birthdays and send emails
 */
const checkBirthdaysAndSend = async () => {
  const today = new Date();

  try {
    const users = await User.find();

    const celebrants = users.filter(user => {
      const dob = new Date(user.dob);
      return (
        dob.getDate() === today.getDate() &&
        dob.getMonth() === today.getMonth()
      );
    });

    console.log(`Found ${celebrants.length} birthday(s) today`);

    for (const user of celebrants) {
      try {
        await sendBirthdayEmail(user);
      } catch (err) {
        console.error(`Failed to send email to ${user.email}`, err.message);
      }
    }

  } catch (err) {
    console.error("Birthday check failed:", err.message);
  }
};

module.exports = { checkBirthdaysAndSend };