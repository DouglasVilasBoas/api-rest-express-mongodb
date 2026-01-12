const { userRepository } = require("../../repository");

async function createUser(user) {
  const newUser =  {
    name: user.name,
    age: user.age,
    city: user.city
  };

  const createdUser = await userRepository.insertOne(newUser);
  return createdUser;

}

module.exports = { createUser };