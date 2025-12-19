const express = require("express");
const router = express.Router();
const User = require("../Models/User");
const bcrypt = require("bcryptjs");

router.post("/registration", async (req, res) => {
  console.log(req.body)
  try {
    const { fullName, phone, email, password, innOrganization } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("пароль захеширован", hashedPassword)
    const newUser = new User({
      fullName,
      phone,
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      innOrganization
    });
    await newUser.save();
    res.status(201).json({
      success: true,
      message: 'Регистрация завершена успешно!',
      user: {
        id: newUser._id,
        email: newUser.email,
        fullName: newUser.fullName
        // Пароль НЕ отправляем!
      }
    })
  } catch (error) {
    if (error.code === 11000) {
      // Извлекаем email из сообщения об ошибке
      const match = error.message.match(/email: "([^"]+)"/);
      const duplicateEmail = match ? match[1] : 'этот email';

      return res.status(409).json({  // 409 Conflict - стандартный код для конфликтов
        success: false,
        message: `Пользователь с email ${duplicateEmail} уже зарегистрирован`,
        errorCode: 'EMAIL_EXISTS',
        suggestion: 'Используйте другой email или восстановите доступ к существующему аккаунту'
      });
    }
    res.json({
      success: false,
      message: 'Ошибка при регистрации: ' + error.message
    });

  }
});

module.exports = router;