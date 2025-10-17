const http = require("http");

const server = http.createServer((req, res) => {
  res.end("Hello ji kaise ho!");
});

server.listen(4000, () => {
  console.log("Server running...");
});
 