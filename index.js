// Tiny task API. Demo only: dependencies are deliberately outdated.
const crypto = require("crypto");
const express = require("express");
const axios = require("axios");
const jwt = require("jsonwebtoken");
const _ = require("lodash");
const moment = require("moment");
const fetch = require("node-fetch");
const argv = require("minimist")(process.argv.slice(2));

const app = express();
const secret = process.env.JWT_SECRET || crypto.randomBytes(32).toString("hex");
const tasks = [];

app.use(express.json());

app.post("/login", (req, res) => {
  res.json({ token: jwt.sign({ user: "demo" }, secret, { expiresIn: "1h" }) });
});

app.post("/tasks", (req, res) => {
  try {
    jwt.verify((req.headers.authorization || "").replace("Bearer ", ""), secret, { algorithms: ["HS256"] });
  } catch (err) {
    return res.status(401).json({ error: "invalid token" });
  }
  const task = { ..._.pick(req.body, ["title", "tag"]), created: moment().toISOString() };
  tasks.push(task);
  res.status(201).json(task);
});

app.get("/tasks", (req, res) => res.json(_.groupBy(tasks, "tag")));

app.get("/status", async (req, res) => {
  try {
    const [a, b] = await Promise.all([
      axios.get("https://api.github.com", { timeout: 5000 }),
      fetch("https://registry.npmjs.org", { timeout: 5000 }),
    ]);
    res.json({ github: a.status, npm: b.status });
  } catch (err) {
    res.status(502).json({ error: "upstream unavailable" });
  }
});

app.listen(argv.port || 3000, "127.0.0.1");
