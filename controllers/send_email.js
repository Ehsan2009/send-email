const nodemailer = require("nodemailer");

const sendEmail = async (req, res) => {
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

module.exports = sendEmail;
