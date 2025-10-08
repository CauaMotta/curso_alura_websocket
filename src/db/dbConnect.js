import { MongoClient } from 'mongodb'

const DB_CONNECTION = process.env.DB_CONNECTION_STRING

const client = new MongoClient(DB_CONNECTION)

let chatsCollection

try {
  await client.connect()

  const db = client.db('alura-websockets')
  chatsCollection = db.collection('chats')

  console.log('Conectado ao MongoDB!')
} catch (err) {
  console.log(err)
}

export { chatsCollection }
