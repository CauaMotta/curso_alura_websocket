import { chatsCollection } from './dbConnect.js'

function findAll() {
  return chatsCollection.find().toArray()
}

function findOne(entity) {
  return chatsCollection.findOne(entity)
}

function create(entity) {
  return chatsCollection.insertOne(entity)
}

function update(name, username, message) {
  return chatsCollection.updateOne(
    {
      name
    },
    {
      $set: {
        [`messages.${username}`]: message
      }
    }
  )
}

export { findAll, create, findOne, update }
