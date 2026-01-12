const { deleteUser } = require("../adapter/delete-user");

async function deleteUserController(req, res) {
  const result = await deleteUser(req.params.id);
  res.send(result).status(200);
}

module.exports = { deleteUserController };