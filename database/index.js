const { MongoClient } = require('mongodb');
const httpErrors = require('http-errors');
const { mongo } = require('../config');

let db = null;

async function connect() {
  try {
    const client = await MongoClient.connect(mongo.url, { connectTimeoutMS: 1000 });
    db = client.db(mongo.database);
    console.info('Connected to MongoDB')
  } catch (error) {
    throw new httpErrors.InternalServerError(`Failed to connect to MongoDB: [${error}] `)
  }
}

function collection(collectionName) {
  try {
    return db.collection(collectionName);
  } catch (error) {
    throw new httpErrors.InternalServerError(`Failed to get collection: ${collectionName}, error: [${error}] `);
  }
}

module.exports = { connect, collection };