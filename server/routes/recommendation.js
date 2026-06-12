const express = require("express");
const router = express.Router();

const gemstones = require("../data/gemstones.json");

router.post("/", (req, res) => {

  const {
    zodiac,
    birthMonth,
    purpose,
    budget
  } = req.body;

  const recommendations = gemstones
    .map((stone) => {

      let score = 0;

      if (stone.zodiac.includes(zodiac))
        score += 40;

      if (stone.birthMonth.includes(birthMonth))
        score += 30;

      if (stone.purpose.includes(purpose))
        score += 20;

      if (stone.price <= budget)
        score += 10;

      return {
        ...stone,
        confidence: score
      };
    })
    .filter((stone) => stone.confidence > 0)
    .sort((a, b) => b.confidence - a.confidence);

  res.json(recommendations);
});

module.exports = router;