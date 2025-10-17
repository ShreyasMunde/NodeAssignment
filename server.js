const http = require("http");

const server = http.createServer((req, res) => {
  switch (req.url) {
    case "/":
      res.end("Home Page");
      break;
    case "/about":
      res.end("About Page");
      break;
    case "/dashboard":
      res.end("Dashboard Page");
      break;
    case "/error":
      res.end("Error Page");
      break;
    default:
      res.end("Error 404: Not Found");
  }
});

server.listen(3000, () => {
  console.log("Server running...");
});
