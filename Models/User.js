const mongoose = require('mongoose');
// 1. Создаем "таблицу" (модель) для пользователей

const userSchema = new mongoose.Schema({
  fullName: String,        // ФИО контактного лица
  phone: String,      // Телефон контактного лица
  email: String,             // E-mail организации
  password: String,          // Пароль
  innOrganization: String    // ИНН организации
})
module.exports = mongoose.model("User", userSchema);