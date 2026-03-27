const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT) || 3000;
const indexPath = path.join(__dirname, "index.html");

http
  .createServer((req, res) => {
    if (req.url !== "/" && req.url !== "/index.html") {
      res.writeHead(404);
      res.end();
      return;
    }
    fs.readFile(indexPath, (err, data) => {
      if (err) {
        res.writeHead(500);
        res.end("Error al leer index.html");
        return;
      }
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(data);
    });
  })
  .listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
  });
