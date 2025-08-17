
const express = require("express");

// Email format validation
function isEmailValid(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Password format validation (at least 8 characters, one uppercase, one lowercase, one number)
function isPasswordValid(password) {
  const passwordRegex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
  return passwordRegex.test(password);
}

module.exports = {
  isEmailValid,
  isPasswordValid
};


