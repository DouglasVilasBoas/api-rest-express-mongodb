const { updateUser } = require("../adapter/update-user");

async function updatedUserController(req, res) {
  const result = await updateUser(req.params.id, req.body);
  res.send(result).status(200)
}

module.exports = { updatedUserController };