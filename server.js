
const http = require("http");
const WebSocket = require("ws");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Voxbox Server is online!");
});

const wss = new WebSocket.Server({ server });

wss.on("connection", (ws) => {
  console.log("Player connected");

  ws.send(JSON.stringify({
    type: "welcome",
    message: "Welcome to Voxbox!"
  }));

  ws.on("message", (message) => {
    console.log("Received:", message.toString());
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, "0.0.0.0", () => {
  console.log("Voxbox server started on port " + PORT);
});
