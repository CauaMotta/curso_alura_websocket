/* eslint-disable no-undef */
import { createChat } from './index-socket.js'

// Username
const saveUsernameBtn = document.getElementById('saveUsernameBtn')
const usernameInput = document.getElementById('username')
const usernameDisplay = document.getElementById('usernameDisplay')
const displayName = document.getElementById('displayName')

const savedUsername = localStorage.getItem('openchat_username')
if (savedUsername) {
  displayName.textContent = savedUsername
  usernameDisplay.classList.remove('d-none')
}
saveUsernameBtn.addEventListener('click', () => {
  const username = usernameInput.value.trim()
  if (!username) {
    alert('Por favor, digite um nome de usuário.')
    return
  }

  localStorage.setItem('openchat_username', username)
  displayName.textContent = username
  usernameDisplay.classList.remove('d-none')
  usernameInput.value = ''
})

// Chat list
const chatList = document.getElementById('chat-list')

function addChat(chatName) {
  chatList.innerHTML += `
    <div class="card chat-card mb-3" id="chat-${chatName}">
        <div class="card-body d-flex justify-content-between align-items-center">
            <span>${chatName}</span>
            <a href="chat.html?chat=${chatName}" class="btn btn-outline-primary btn-sm">Entrar <i class="fa-solid fa-arrow-right"></i></a>
        </div>
    </div>
`
}

// New chat
const chatName = document.getElementById('chatName')
const createChatBtn = document.getElementById('createChatBtn')

createChatBtn.addEventListener('click', () => {
  createChat(chatName.value.trim())
  window.location = `/chat.html?chat=${chatName.value.trim()}`
  chatName.value = ''
})

export { addChat }
