const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors());

app.post("/send-email", async (req, res) => {
  const { name, email, message } = req.body;
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: "yourgmail@gmail.com", pass: "your_app_password" },
    });
    await transporter.sendMail({
      from: email,
      to: "yourgmail@gmail.com",
      subject: `Message from ${name}`,
      text: message,
    });
    res.json({ success: true });
  } catch (err) {
    res.json({ success: false });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));