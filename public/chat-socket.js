import { addMessage } from './chat.js'

/* eslint-disable no-undef */
const socket = io()

socket.on('message_clients', (message, user) => {
  addMessage(message, user)
})

function pullMessages(chat) {
  socket.emit('pull_messages', chat, messages => {
    for (const message in messages) {
      addMessage(messages[message], message)
    }
  })
}

function selectChat(chat) {
  socket.emit('select_chat', chat)
}

function sendMessage(message, chat, user) {
  socket.emit('send_message', message, chat, user)
}

export { sendMessage, selectChat, pullMessages }
