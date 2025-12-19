const mongoose = require('mongoose');
// 1. Создаем "таблицу" (модель) для пользователей

const userSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, "ФИО контактного лица обязательно"],
    trim: true,
    minlength: [2, 'ФИО должно быть не менее 2 символов'],
    maxlength: [100, 'ФИО не должно превышать 100 символов']
  },
  phone: {
    type: String,
    required: [true, 'Телефон контактного лица обязателен'],
    trim: true,
    match: [/^[\+]?[0-9\s\-\(\)]{10,15}$/, 'Введите корректный номер телефона']
  },
  email: {
    type: String,
    required: [true, 'Email организации обязателен'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\S+@\S+\.\S+$/, 'Введите корректный email адрес']
  },
  password: {
    type: String,
    required: [true, 'Пароль обязателен'],
    minlength: [6, 'Пароль должен содержать минимум 6 символов']
  },
  innOrganization: {
    type: String,
    required: [true, 'ИНН организации обязателен'],
    trim: true,
    match: [/^[0-9]{10}$|^[0-9]{12}$/, 'ИНН должен содержать 10 или 12 цифр']
  },
  lastLogin: {
    type: Date
  }
}, {
  timestamps: true // Добавляет createdAt и updatedAt
})
module.exports = mongoose.model("User", userSchema);