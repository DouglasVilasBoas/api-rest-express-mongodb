module.exports = ({ db, collectionName }) => ({
  findAll: async () => db.collection(collectionName).find({}).toArray(),
  findOne: async (filter) => db.collection(collectionName).findOne(filter),
  insertOne: async (document) => db.collection(collectionName).insertOne(document),
  updateOne: async (filter, document) => db.collection(collectionName).updateOne(filter, { $set: document }),
  deleteOne: async (filter) => db.collection(collectionName).deleteOne(filter),
});