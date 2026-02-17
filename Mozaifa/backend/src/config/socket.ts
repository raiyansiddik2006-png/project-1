import { Server as HttpServer } from "node:http";
import { Server as SocketIOServer, Socket } from "socket.io";

let io: SocketIOServer;

// Regex patterns
const devOriginRegex = /^http:\/\/localhost:\d{3,5}$/; // any localhost port
const prodOriginRegex = /^https?:\/\/([a-z0-9-]+\.)?mozaifa\.com$/i; // all subdomains of mik.com

export const initSocket = (server: HttpServer) => {
  io = new SocketIOServer(server, {
    cors: {
      origin: (origin, callback) => {
        // Allow requests with no origin (Postman, curl, server-to-server)
        if (!origin) return callback(null, true);

        if (devOriginRegex.test(origin) || prodOriginRegex.test(origin)) {
          callback(null, true); // allowed
        } else {
          console.warn(`Socket.IO CORS blocked: ${origin}`);
          callback(new Error("Not allowed by CORS"));
        }
      },
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      credentials: true, // allow cookies/auth
    },
  });

  io.on("connection", (socket: Socket) => {
    console.log(`Socket connected: ${socket.id}`);

    socket.on("disconnect", () => {
      console.log(`Socket disconnected: ${socket.id}`);
    });
  });

  return io;
};

// Getter to access io in controllers/services
export const getIO = (): SocketIOServer => {
  if (!io) throw new Error("Socket.io not initialized!");
  return io;
};
