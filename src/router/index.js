const { Router } = require('express');
const { findAllUsersController } = require('../controller/find-all-users');
const { findUsersByIdController } = require('../controller/find-user-by-id');
const { createUserController } = require('../controller/create-user');
const { updatedUserController } = require('../controller/update-user');
const { deleteUserController } = require('../controller/delete-user');

const router = Router();

router.get('/users', findAllUsersController);
router.get('/user/:id', findUsersByIdController);
router.post('/user', createUserController);
router.put('/user/:id', updatedUserController);
router.delete('/user/:id', deleteUserController);



module.exports = router