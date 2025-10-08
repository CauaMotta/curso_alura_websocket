import 'dotenv/config'
import http from 'http'
import app from './src/app.js'
import { Server } from 'socket.io'

import './src/db/dbConnect.js'
import { create, findAll, findOne, update } from './src/db/controller.js'

const PORT = 3000

const serverHttp = http.createServer(app)

serverHttp.listen(PORT, () => console.log(`Escutando a porta: ${PORT}`))

const io = new Server(serverHttp)

io.on('connection', socket => {
  socket.on('pull_chats', async addChats => {
    const chats = await findAll()
    addChats(chats)
  })

  socket.on('create_chat', async name => {
    const exist = (await findOne({ name })) !== null

    if (exist) {
      socket.emit('chat_exist', name)
    } else {
      const result = await create({ name })

      if (result.acknowledged) {
        io.emit('create_chat_interface', name)
      }
    }
  })

  socket.on('select_chat', chat => {
    socket.join(chat)
  })

  socket.on('pull_messages', async (name, addMessages) => {
    const { messages } = await findOne({ name })
    addMessages(messages)
  })

  socket.on('send_message', async (message, chat, username) => {
    const response = await update(chat, username, message)

    if (response.modifiedCount) {
      io.to(chat).emit('message_clients', message, username)
    }
  })
})
