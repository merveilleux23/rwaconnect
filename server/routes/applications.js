const express = require("express");
const router = express.Router();

let applications = [];

router.post("/", (req, res) => {
  applications.push({ id: Date.now(), ...req.body });
  res.json({ message: "Applied" });
});

router.get("/", (req, res) => {
  res.json(applications);
});

module.exports = router;
