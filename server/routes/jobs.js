const express = require("express");
const router = express.Router();

let jobs = []; // replace with DB

router.get("/", (req, res) => {
  res.json(jobs);
});

router.get("/:id", (req, res) => {
  const job = jobs.find(j => j.id == req.params.id);
  res.json(job);
});

router.post("/", (req, res) => {
  const job = { id: Date.now(), ...req.body };
  jobs.push(job);
  res.json(job);
});

router.put("/:id", (req, res) => {
  jobs = jobs.map(j =>
    j.id == req.params.id ? { ...j, ...req.body } : j
  );
  res.json({ message: "Updated" });
});

router.delete("/:id", (req, res) => {
  jobs = jobs.filter(j => j.id != req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;
