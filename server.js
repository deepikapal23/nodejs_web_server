const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const pagesDirectory = path.join(__dirname, "pages");
const cssPath = path.join(__dirname, "public", "css", "style.css");

const routes = {
  "/": "home.html",
  "/Home": "home.html",
  "/About": "about.html",
  "/Contact": "contact.html"
};

function sendFile(res, filePath, contentType = "text/html") {
  fs.readFile(filePath, (error, content) => {
    if (error) {
      res.writeHead(500, { "Content-Type": "text/html; charset=utf-8" });
      res.end("<h1>500 - Internal Server Error</h1><p>Unable to load the requested page.</p>");
      return;
    }

    res.writeHead(200, { "Content-Type": `${contentType}; charset=utf-8` });
    res.end(content);
  });
}

const server = http.createServer((req, res) => {
  const requestedPath = new URL(req.url, `http://${req.headers.host}`).pathname;

  // Serve the stylesheet separately.
  if (requestedPath === "/style.css") {
    return sendFile(res, cssPath, "text/css");
  }

  const pageName = routes[requestedPath];

  if (pageName) {
    return sendFile(res, path.join(pagesDirectory, pageName));
  }

  // Custom 404 page for all unknown routes.
  fs.readFile(path.join(pagesDirectory, "404.html"), (error, content) => {
    res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
    res.end(error ? "<h1>404 - Page Not Found</h1>" : content);
  });
});

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running at http://localhost:${PORT}`);
  console.log("Available routes: /Home, /About, /Contact");
});

server.on("error", (error) => {
  console.error("Server error:", error.message);
});
