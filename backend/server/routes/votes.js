const express = require("express");
const Vote = require("../models/Vote");

const router = express.Router();

router.get("/", async (req, res) => {
  const votes = await Vote.find();
  res.json(votes);
});

router.post("/vote", async (req, res) => {
  const { party } = req.body;
  const vote = await Vote.findOneAndUpdate(
    { party },
    { $inc: { count: 1 } },
    { new: true, upsert: true }
  );
  res.json(vote);
});

module.exports = router;
