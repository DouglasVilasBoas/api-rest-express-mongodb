const { createUser } = require("../adapter/create-user");

async function createUserController(req, res) {
  
  const result = await createUser(req.body);
  res.send(result).status(201);
}

module.exports = { createUserController };