const net = require("net");

const client = new net.Socket();
const port = 5432;
const host = "127.0.0.1";

console.log(`Attempting to connect to ${host}:${port}...`);

client.connect(port, host, () => {
  console.log("Connected successfully via TCP!");
  client.destroy(); // kill client after server's response
});

client.on("error", (err) => {
  console.error("Connection failed:", err.message);
});

client.on("close", () => {
  console.log("Connection closed");
});
