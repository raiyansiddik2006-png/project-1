import "dotenv/config";
import { app } from "@/app";
import { EnvConfig } from "@/config/env";
import http from "http";
import { connectDB } from "./config/db";
import { initSocket } from "./config/socket";
async function StartServer() {
  await connectDB();
  const server = http.createServer(app);
  initSocket(server);
  server.listen(EnvConfig.PORT);
}
StartServer();
