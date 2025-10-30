const http = require("http");
const express = require('express')
const app = express();
const connectDB = require("./config");

const routes = require("./routes/route");
const cors = require("cors");
// Enable CORS for all routes
app.use(cors());

// Example: parse JSON body
app.use(express.json());

app.set('view engine', 'ejs'); 


// Create a server
const server = http.createServer((req, res) => {
  // Set the response header
  res.writeHead(200, { "Content-Type": "text/plain" });

  // Send response
  res.end("Hello!  This is a basic HTTP server.");
});

app.use("/api", routes);

app.get("/", (req, res) => {
  res.render("index", { title: "Home Page", message: "Hello from EJS!" });
});


// Choose a port 
const PORT = 3036;

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});  