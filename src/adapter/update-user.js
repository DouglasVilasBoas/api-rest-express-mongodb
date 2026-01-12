const { ObjectId } = require("mongodb");
const { userRepository } = require("../../repository");

async function updateUser(id, user) {
  const newUser = {
    name: user.name,
    age: user.age,
    city: user.city
  };

  const updatedUser = await userRepository.updateOne({ _id: new ObjectId(id) }, newUser);
  return updatedUser
};

module.exports = { updateUser };