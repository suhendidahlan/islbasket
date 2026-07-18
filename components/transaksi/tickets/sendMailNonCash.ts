import nodemailer from "nodemailer";

export const sendMailNonCash = async ({
  pesan,
  email,
  subject,
  text,
}: {
  pesan: string;
  email: string;
  subject: string;
  text: string;
}) => {
  var transporter = nodemailer.createTransport({
    service: process.env.NODEMAILER_SERVICE,
    secure: true,
    auth: {
      user: process.env.NODEMAILER_USER,
      pass: process.env.NODEMAILER_PASSWORD,
    },
    from: process.env.NODEMAILER_USER,
  });

  try {
    await transporter.sendMail({
      from: process.env.NODEMAILER_USER,
      to: email,
      // envelope: {
      //   from: "Daemon <apparel@suheapp.com>", // used as MAIL FROM: address for SMTP
      //   to: email, // used as RCPT TO: address for SMTP
      // },
      subject: subject,
      text: text,
      html: pesan,
    });
  } catch (error) {
    return { message: "Failed to register data" };
  }
};
