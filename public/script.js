const socket = io();
const messages = document.getElementById("messages");
const messageInput = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const usernameInput = document.getElementById("username");

// Send message
sendBtn.addEventListener("click", () => {
    const text = messageInput.value;
    const user = usernameInput.value || "Anonymous";
    if (!text) return;

    socket.emit("chat message", { text, user });
    messageInput.value = "";
});

// Receive message
socket.on("chat message", (msg) => {
    const li = document.createElement("li");
    li.textContent = `[${msg.time}] ${msg.user}: ${msg.text}`;
    messages.appendChild(li);
    messages.scrollTop = messages.scrollHeight;
});
