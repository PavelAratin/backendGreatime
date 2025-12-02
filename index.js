const express = require('express');
const mongoose = require('mongoose');
const cors = require("cors");
const User = require("./Models/User.js")
require('dotenv').config();

const app = express();
const port = process.env.PORT;

app.use(cors());
app.use(express.json());


// Подключаемся к MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Подключились к MongoDB!'))
  .catch(err => console.log('❌ Ошибка:', err));

app.post("/auth/registration", async (req, res) => {
  console.log(req.body)
  try {
    const { fullName, phone, email, password, innOrganization } = req.body;
    const newUser = new User({
      fullName,
      phone,
      email,
      password,
      innOrganization
    });
    await newUser.save();
    res.json({
      success: true,
      message: 'Организация успешно зарегистрирована!',
      organization: newUser  // возвращаем данные обратно
    })
  } catch (error) {
    res.json({
      success: false,
      message: 'Ошибка при регистрации: ' + error.message
    });

  }
})


app.listen(port, () => {
  console.log(`🚀 Сервер запущен: http://localhost:${port}`);
  console.log('📌 Регистрация: POST http://localhost:5000/register');
});