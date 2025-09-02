const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);
const PORT = 3000;

app.use(express.static("public"));

// Handle socket connections
io.on("connection", (socket) => {
    console.log("A user connected");

    // Listen for chat message
    socket.on("chat message", (msg) => {
        const timestamp = new Date().toLocaleTimeString();
        io.emit("chat message", { text: msg.text, user: msg.user, time: timestamp });
    });

    socket.on("disconnect", () => {
        console.log("A user disconnected");
    });
});

http.listen(PORT, () => console.log(`🚀 Chat app running at http://localhost:${PORT}`));
