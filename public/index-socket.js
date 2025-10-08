/* eslint-disable no-undef */
import { addChat } from './index.js'

const socket = io()

socket.emit('pull_chats', chats => {
  chats.forEach(e => addChat(e.name))
})

socket.on('chat_exist', name => {
  alert(`O chat '${name}' já existe!`)
})

socket.on('create_chat_interface', name => {
  addChat(name)
})

function createChat(chatName) {
  socket.emit('create_chat', chatName)
}

export { createChat }
