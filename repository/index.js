const db = require('../database');
const {mongo} = require('../config');
const factory = require('./factory');

const userRepository = factory({ db, collectionName: mongo.collection.users });

module.exports = { userRepository };
