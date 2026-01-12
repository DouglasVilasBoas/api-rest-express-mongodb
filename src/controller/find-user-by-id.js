const { findUserById } = require("../adapter/find-user-by-id");

async function findUsersByIdController(req, res) {
  const result = await findUserById(req.params.id);
  res.send(result).status(200);
}

module.exports = { findUsersByIdController };