/* eslint-disable no-undef */
import { pullMessages, selectChat, sendMessage } from './chat-socket.js'

// Collect chat name
const params = new URLSearchParams(window.location.search)
let chat = params.get('chat')
if (chat === null) chat = 'Novo Chat'

const chatTitle = document.getElementById('chatTitle')
chatTitle.textContent = chat

selectChat(chat)
pullMessages(chat)

// Send message
const sendBtn = document.getElementById('sendBtn')
const messageInput = document.getElementById('messageInput')

let username = localStorage.getItem('openchat_username')
if (!username) {
  username = `User${Math.floor(Math.random() * 100000)}`
  localStorage.setItem('openchat_username', username)
}

sendBtn.addEventListener('click', () => pushMessage())

messageInput.addEventListener('keydown', e => {
  if (e.key === 'Enter') pushMessage()
})

function pushMessage() {
  const date = new Date()
  const day = String(date.getDate()).padStart(2, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const year = date.getFullYear()
  const hour = String(date.getHours()).padStart(2, '0')
  const minute = String(date.getMinutes()).padStart(2, '0')
  const seconds = String(date.getSeconds()).padStart(2, '0')
  const dateFormatted = `${day}-${month}-${year}_${hour}:${minute}:${seconds}`

  const user = `${username}_${dateFormatted}`

  sendMessage(messageInput.value.trim(), chat, user)
  messageInput.value = ''
}

// Display message
const chatBody = document.getElementById('chatBody')

function addMessage(message, username) {
  const [user, date, hours] = username.split('_')
  const [hour, minute, second] = hours.split(':')
  const [day, month, year] = date.split('-')

  const today = new Date()
  const currentDay = String(today.getDate()).padStart(2, '0')
  const currentMonth = String(today.getMonth() + 1).padStart(2, '0')
  const currentYear = String(today.getFullYear())

  const sameDay =
    currentYear === year && currentMonth === month && currentDay === day

  chatBody.innerHTML += `
    <div>
      <small class="user">
        ${user} - ${sameDay ? '' : `${day}/${month}`} ${hour}:${minute}
      </small>
      <div class="message">${message}</div>
    </div>
  `

  chatBody.scrollTop = chatBody.scrollHeight
}

export { addMessage }
