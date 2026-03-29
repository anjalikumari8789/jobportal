const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const getSaltRounds = () => Number(process.env.BCRYPT_SALT_ROUNDS || 10);

exports.hashPassword = async (password) => {
  return bcrypt.hash(password, getSaltRounds());
};

exports.verifyPassword = async (password, passwordHash) => {
  if (!passwordHash) return false;
  return bcrypt.compare(password, passwordHash);
};

exports.generateJWT = async (mail, valid, role) => {
  return jwt.sign({ mail, valid, role }, process.env.JWT_SECRET, {
    expiresIn: "24h",
  });
};

exports.isValidPassword = (password) => {
  return typeof password === "string" && password.length >= 6;
};
