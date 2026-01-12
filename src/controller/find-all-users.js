const { findAllUsers } = require('../adapter/find-all-users');

async function findAllUsersController(req, res) {
  const result = await findAllUsers()
  res.send(result).status(200);
}

module.exports = { findAllUsersController };