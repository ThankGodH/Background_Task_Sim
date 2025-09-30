// server.js
const express = require("express");
const fs = require("fs").promises;

const app = express();
const PORT = 3000;

// 1. Callback simulation
app.get("/callback", (req, res) => {
  function fetchDataCallback(callback) {
    setTimeout(() => {
      const data = { id: 1, name: "ThankGod" };
      callback(null, data);
    }, 1000);
  }

  fetchDataCallback((err, result) => {
    if (err) return res.status(500).json({ error: "Something went wrong" });
    res.json(result);
  });
});

// 2. Promise simulation
app.get("/promise", (req, res) => {
  function fetchDataPromise() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve({ id: 2, name: "ThankGod" });
      }, 1000);
    });
  }

  fetchDataPromise()
    .then((data) => res.json(data))
    .catch((err) => res.status(500).json({ error: err.message }));
});

// 3. Async/Await simulation
app.get("/async", async (req, res) => {
  function fetchDataAsync() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ id: 3, name: "ThankGod" });
      }, 1000);
    });
  }

  try {
    const data = await fetchDataAsync();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. File reading using fs.promises
app.get("/file", async (req, res) => {
  try {
    const content = await fs.readFile("data.txt", "utf-8");
    res.json({ message: "File read successfully", content });
  } catch (err) {
    res.status(500).json({ error: "File could not be read", details: err.message });
  }
});

// 5. Helper function simulateDelay
function simulateDelay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// 6. Chain simulation: login → fetch data → render
app.get("/chain", async (req, res) => {
  try {
    await simulateDelay(500);
    console.log("Login successful");

    await simulateDelay(1000);
    console.log("Data fetched");

    await simulateDelay(800);
    console.log("Rendered successfully");

    res.json({
      steps: ["Login successful", "Data fetched", "Rendered successfully"],
    });
  } catch (err) {
    res.status(500).json({ error: "Error in chain", details: err.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
