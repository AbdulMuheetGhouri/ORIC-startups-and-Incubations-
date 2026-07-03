require("dotenv").config();

const express = require("express");
const app = express();
exports.app = app;
const path = require("path");
const DBConn = require("./mongoose-connection");
const User = require("./models/User");
const bcrypt = require("bcrypt");
const Startup = require("./models/Startup");
const Connection = require("./models/ConnectionRequest");
const session = require("express-session");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const methodOverride = require("method-override");
const ConnectionRequest = require("./models/ConnectionRequest");
const { connect } = require("mongoose");
const feedback = require('./models/Feedback');
const Message = require('./models/Messages');

const http = require("http");
const { Server } = require("socket.io");
const cookie = require("cookie");

app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  resave: false,
  saveUninitialized: true,
  secret: process.env.SESSION_SECRET,
}));

app.set("view engine", "ejs");
app.set("views", "views");
app.use(express.static(path.join(__dirname, "/public")));
app.use(methodOverride("_method"));

const server = http.createServer(app);
exports.server = server;
const io = new Server(server);

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);

  socket.on("joinRoom", async (connectionRequestId) => {
    try {
      const rawCookies = socket.handshake.headers.cookie;

      if (!rawCookies) {
        return socket.emit("errorMessage", "Not logged in.");
      }

      const parsedCookies = cookie.parse(rawCookies);
      const token = parsedCookies.token;

      if (!token) {
        return socket.emit("errorMessage", "Not logged in.");
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      const request = await ConnectionRequest.findById(connectionRequestId).populate("startup");

      if (!request) {
        return socket.emit("errorMessage", "Request not found.");
      }

      if (request.connectionStatus !== "accepted") {
        return socket.emit("errorMessage", "This chat session is not active.");
      }

      const isInvestor = request.investor.toString() === decoded.id.toString();
      const isStartupOwner = request.startup.submittedBy.toString() === decoded.id.toString();

      if (!isInvestor && !isStartupOwner) {
        return socket.emit("errorMessage", "You are not authorized to join this chat.");
      }

      const user = await User.findById(decoded.id);
      if (!user) {
        return socket.emit("errorMessage", "User profile context invalid.");
      }

      // Setting core data references safely into the session tunnel
      socket.data.userId = user._id.toString();
      socket.data.userName = user.fullName; // FIXED: Maintained real name consistency
      socket.data.role = user.role;
      socket.data.senderModel = "User";

      socket.join(connectionRequestId);

      console.log(`Socket ${socket.id} joined room ${connectionRequestId}`);

      socket.emit("joinedRoom", {
        success: true,
        roomId: connectionRequestId,
      });

    } catch (err) {
      console.error("joinRoom error:", err);
      socket.emit("errorMessage", "Authentication failed.");
    }
  });

  socket.on("sendMessage", async ({ connectionRequestId, text }) => {
    try {
      if (!socket.rooms.has(connectionRequestId)) {
        return socket.emit("errorMessage", "You haven't joined this room.");
      }

      if (!text.trim()) return;

      // Persisting the structured dynamic payload inside MongoDB Message schema
      const newMessage = await Message.create({
        connectionRequest: connectionRequestId,
        sender: socket.data.userId,
        senderModel: socket.data.senderModel,
        senderName: socket.data.userName,
        senderRole: socket.data.role,
        text: text.trim()
      });

      // Broadcasting the verified structure down to the client layout frames
      io.to(connectionRequestId).emit("receiveMessage", {
        _id: newMessage._id,
        senderId: socket.data.userId,
        senderName: socket.data.userName,
        senderRole: socket.data.role,
        text: newMessage.text,
        time: new Date(newMessage.createdAt).toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit"
        })
      });

    } catch (err) {
      console.error("Message handling transmission error:", err);
      socket.emit("errorMessage", "Message could not be sent.");
    }
  });
  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

const chatRoutes = require("./routes/chat");
const authRoutes = require("./routes/auth");
const connectionRequestRoutes = require("./routes/connectionRequest");
const feedbackRoutes = require("./routes/feedback");
const investorRoutes = require("./routes/investor");
const startupRoutes = require("./routes/startup");
const studentRoutes = require("./routes/student");
const formRoutes = require("./routes/form");

app.use("/",chatRoutes);
app.use("/",authRoutes);
app.use("/",connectionRequestRoutes);
app.use("/",feedbackRoutes);
app.use("/",investorRoutes);
app.use("/",startupRoutes);
app.use("/",studentRoutes);
app.use("/",formRoutes);

server.listen(3000, () => console.log("server is running at 3000 port"));

app.use((err, req, res, next) => {
  let { status=500, message="some error occurred." } = err;
  console.log(err);
  return res.status(status).send(message);
});
