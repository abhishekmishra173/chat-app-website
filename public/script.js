const socket = io();

// DOM Elements
const joinScreen = document.getElementById("join-screen");
const chatScreen = document.getElementById("chat-screen");
const joinForm = document.getElementById("join-form");
const chatMessages = document.getElementById("chat-messages");
const roomNameDisplay = document.getElementById("room-name");
const userCountDisplay = document.getElementById("user-count");
const usersList = document.getElementById("users-list");
const customRoomInput = document.getElementById("custom-room");
const bgInput = document.getElementById("bg-input"); // New background input
const chatInterface = document.getElementById("chat-bg-container"); // Container to change bg
const resetBgBtn = document.getElementById("reset-bg-btn");

let currentUser = "";
let currentRoom = "";

// --- NEW FEATURE: BACKGROUND IMAGE LOGIC ---

// 1. Upload Custom Background
bgInput.addEventListener("change", function (event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function (e) {
      // Apply the image to the chat background
      chatInterface.style.backgroundImage = `url(${e.target.result})`;
      // Add a slight overlay so text remains readable
      chatInterface.style.boxShadow =
        "inset 0 0 0 2000px rgba(255, 248, 231, 0.3)";
        chatInterface.style.backgroundSize = "cover";
        chatInterface.style.backgroundPosition = "center";

        // Show the Reset Button
        resetBgBtn.style.display = "flex";
    };
    reader.readAsDataURL(file);
  }
});


  // 2. Reset to Default Theme
resetBgBtn.addEventListener('click', () => {
    // Remove inline styles to revert to CSS defaults
    chatInterface.style.backgroundImage = '';
    chatInterface.style.backgroundSize = '';
    chatInterface.style.backgroundPosition = '';
    
    // Hide the Reset Button
    resetBgBtn.style.display = 'none';
    
    // Clear the file input (so you can select the same image again if you want)
    bgInput.value = '';
});
// --------------------------------------------

// 1. Join Chat Logic
joinForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const username = document.getElementById("username").value.trim();
  const roomSelect = document.getElementById("room").value;
  const customRoom = customRoomInput.value.trim();

  currentRoom = customRoom || roomSelect;

  if (!username) {
    alert("Please enter a username.");
    return;
  }
  if (!currentRoom) {
    alert("Please select a room from the list or create a new one!");
    return;
  }

  currentUser = username;
  socket.emit("joinRoom", { username, room: currentRoom });
});

// 2. Handle Successful Join / Messages
socket.on("message", (message) => {
  if (joinScreen.classList.contains("active")) {
    joinScreen.classList.remove("active");
    chatScreen.classList.add("active");
    roomNameDisplay.innerText = currentRoom;
  }
  outputMessage(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
});

// 3. Error Handling
socket.on("error_message", (msg) => {
  alert(msg);
  location.reload();
});

// 4. Update User List
socket.on("roomUsers", ({ users }) => {
  userCountDisplay.innerText = users.length;
  usersList.innerHTML = users
    .map(
      (user) =>
        `<li><i class="fas fa-gem" style="color: #E6A520; font-size: 10px;"></i> ${user.username}</li>`,
    )
    .join("");
});

// 5. Send Message
document.getElementById("chat-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const msgInput = document.getElementById("msg");
  const msg = msgInput.value.trim();
  if (!msg) return;

  socket.emit("chatMessage", msg);
  msgInput.value = "";
  msgInput.focus();
});

// 6. Typing Indicator
const typingDisplay = document.getElementById("typing-indicator");
let typingTimeout;
document.getElementById("msg").addEventListener("input", () => {
  socket.emit("typing");
});
socket.on("typing", (username) => {
  typingDisplay.innerText = `${username} is composing...`;
  typingDisplay.style.color = "#7A4A00";
  typingDisplay.style.opacity = 1;
  clearTimeout(typingTimeout);
  typingTimeout = setTimeout(() => (typingDisplay.style.opacity = 0), 2000);
});

// 7. Leave Button
document.getElementById("leave-btn").addEventListener("click", () => {
  if (confirm("Do you wish to depart the royal chamber?")) location.reload();
});

// 8. Message Output & Formatting
function outputMessage(message) {
  const div = document.createElement("div");
  const isSystem = message.username === "System";
  const isMe = message.username === currentUser;

  div.classList.add("message");
  if (isSystem) div.classList.add("system");
  else div.classList.add(isMe ? "outgoing" : "incoming");

  let text = message.text;

  // Formatting
  text = text.replace(/\*(.*?)\*/g, "<b>$1</b>");
  text = text.replace(/_(.*?)_/g, "<em>$1</em>");
  const urlRegex = /(https?:\/\/[^\s]+)/g;

  // Links need special color handling for outgoing messages
  const linkColor = isMe ? "#ffffff" : "#7A4A00";
  text = text.replace(
    urlRegex,
    `<a href="$1" target="_blank" style="color: ${linkColor}; text-decoration: underline;">$1</a>`,
  );

  div.innerHTML = `
        ${!isSystem ? `<span class="meta">${message.username} <span>${message.time}</span></span>` : ""}
        <p>${text}</p>
    `;
  chatMessages.appendChild(div);
}
