const { Server } = require("socket.io");
const Redis = require("ioredis");

// Creates redis clients for publishing and subscribing to messages
const Pub = new Redis({
  host: "127.0.0.1",
  port: 6379,
});

const Sub = new Redis({
  host: "127.0.0.1",
  port: 6379,
});

class SocketService {
  constructor() {
    console.log("Init Socket Service....");
    this._io = new Server({
      cors: {
        allowedHeaders: "*",
        origin: "*",
      },
    });
    Sub.subscribe('MESSAGES');
    // Ensure that redis listener is registered only once
   
  }

  initListeners() {
    const io = this.io;
    console.log("Initialised socket listeners");
    io.on("connect", (socket) => {
      console.log("new socket connected", socket.id);

      socket.on("event:message", async ({ message }) => {
        console.log("new message received:", message);
        await Pub.publish("MESSAGES", JSON.stringify({ message }));
      });

    });

    Sub.on('message', (channel, message) => {
        if (channel === "MESSAGES") {
          console.log('received message:', message);
          this._io.emit("message", message);
        }
      });
  }

  get io() {
    return this._io;
  }
}

module.exports = SocketService;
