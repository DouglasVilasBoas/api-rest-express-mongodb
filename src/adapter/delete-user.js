const { ObjectId } = require("mongodb");
const { userRepository } = require("../../repository");

async function deleteUser(id) {
  const deletedUser = await userRepository.deleteOne({ _id: new ObjectId(id) });
  return deletedUser; 
}

module.exports = { deleteUser };