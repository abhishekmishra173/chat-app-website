const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
const xss = require("xss");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, "public")));

const users = {};

// Initialize with default rooms so the list is never empty
const activeRooms = new Set(["General", "Tech Talk", "Gaming", "Music"]);

io.on("connection", (socket) => {
  // 1. IMMEDIATELY send the list of active rooms to the new user
  socket.emit("roomList", Array.from(activeRooms));

  socket.on("joinRoom", ({ username, room }) => {
    const userExists = Object.values(users).some(
      (u) => u.username === username && u.room === room,
    );

    if (userExists) {
      socket.emit("error_message", "Username already taken in this room.");
      return;
    }

    const user = { username, room };
    users[socket.id] = user;
    socket.join(user.room);

    // Add to active rooms if new and broadcast update to EVERYONE
    if (!activeRooms.has(room)) {
      activeRooms.add(room);
      io.emit("roomList", Array.from(activeRooms));
    }

    // Welcome current user
    socket.emit("message", formatMessage("System", `Welcome to ${user.room}!`));

    // Broadcast to others
    socket.broadcast
      .to(user.room)
      .emit("message", formatMessage("System", `${user.username} has joined.`));

    // Send room users info
    io.to(user.room).emit("roomUsers", {
      room: user.room,
      users: getRoomUsers(user.room),
    });
  });

  socket.on("chatMessage", (msg) => {
    const user = users[socket.id];
    if (user) {
      io.to(user.room).emit("message", formatMessage(user.username, msg));
    }
  });

  socket.on("typing", () => {
    const user = users[socket.id];
    if (user) socket.broadcast.to(user.room).emit("typing", user.username);
  });

  socket.on("disconnect", () => {
    const user = users[socket.id];
    if (user) {
      io.to(user.room).emit(
        "message",
        formatMessage("System", `${user.username} has left.`),
      );
      delete users[socket.id];
      io.to(user.room).emit("roomUsers", {
        room: user.room,
        users: getRoomUsers(user.room),
      });
    }
  });
});

function formatMessage(username, text) {
  return {
    username,
    text: xss(text),
    time: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
  };
}

function getRoomUsers(room) {
  return Object.values(users).filter((user) => user.room === room);
}

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
