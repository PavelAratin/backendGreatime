const express = require('express');
const mongoose = require('mongoose');
const cors = require("cors");
const authRoutes = require("./Routes/authRoutes.js");
require('dotenv').config();

const app = express();
const port = process.env.PORT;

app.use(cors());
app.use(express.json());


// Подключаемся к MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Подключились к MongoDB!'))
  .catch(err => console.log('❌ Ошибка:', err));

// app.post("/auth/registration", async (req, res) => {
//   console.log(req.body)
//   try {
//     const { fullName, phone, email, password, innOrganization } = req.body;
//     const newUser = new User({
//       fullName,
//       phone,
//       email: email.toLowerCase().trim(),
//       password,
//       innOrganization
//     });
//     await newUser.save();
//     res.status(201).json({
//       success: true,
//       message: 'Регистрация завершена успешно!',
//       user: {
//         id: newUser._id,
//         email: newUser.email,
//         fullName: newUser.fullName
//         // Пароль НЕ отправляем!
//       }
//     })
//   } catch (error) {
//     if (error.code === 11000) {
//       // Извлекаем email из сообщения об ошибке
//       const match = error.message.match(/email: "([^"]+)"/);
//       const duplicateEmail = match ? match[1] : 'этот email';

//       return res.status(409).json({  // 409 Conflict - стандартный код для конфликтов
//         success: false,
//         message: `Пользователь с email ${duplicateEmail} уже зарегистрирован`,
//         errorCode: 'EMAIL_EXISTS',
//         suggestion: 'Используйте другой email или восстановите доступ к существующему аккаунту'
//       });
//     }
//     res.json({
//       success: false,
//       message: 'Ошибка при регистрации: ' + error.message
//     });

//   }
// })

app.use("/auth", authRoutes)

app.listen(port, () => {
  console.log(`🚀 Сервер запущен: http://localhost:${port}`);
});