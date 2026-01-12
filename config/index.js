require('dotenv').config({ quiet: true });

module.exports = {
  app: {
    port: process.env.PORT,
  },
  mongo: {
    url: process.env.MONGO_URL,
    database: process.env.MONGO_DB_NAME,
    collection: {
      users: process.env.MONGO_DB_USERS_COLLECTION,
    },
  },
}