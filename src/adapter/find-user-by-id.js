const { ObjectId } = require("mongodb");
const { userRepository } = require("../../repository");

async function findUserById(id) {
  const user = await userRepository.findOne({ _id: new ObjectId(id) });
  return user;
}

module.exports = { findUserById };