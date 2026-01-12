const { userRepository } = require("../../repository");

async function findAllUsers() {
  const users = await userRepository.findAll();
  return users;
}

module.exports = { findAllUsers };