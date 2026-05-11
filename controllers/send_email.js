const nodemailer = require("nodemailer");
const sgMail = require("@sendgrid/mail");

const sendEmailEthereal = async (req, res) => {
  let testAccount = await nodemailer.createTestAccount();

  const transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    auth: {
      user: "roxane.marquardt@ethereal.email",
      pass: "6MkHXTYKFz5t7DE6QS",
    },
  });

  let info = await transporter.sendMail({
    from: "'ehsan' <ehsan@gmail.com",
    to: "bar@gmail.com",
    subject: "hello",
    html: "<h2>sending emails with nodejs</h2>",
  });

  res.json(info);
};

const sendEmail = async (req, res) => {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);

  const msg = {
    to: "napem98@gmail.com", // Change to your recipient
    from: "ehsanjavdan77@gmail.com", // Change to your verified sender
    subject: "Sending with SendGrid is Fun",
    text: "and easy to do anywhere, even with Node.js",
    html: "<strong>and easy to do anywhere, even with Node.js</strong>",
  };

  const info = await sgMail.send(msg);

  res.json(info);
};

module.exports = sendEmail;
