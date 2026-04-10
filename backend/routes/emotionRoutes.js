const express = require("express");
const router = express.Router();
const { detectEmotionFromText } = require("../controllers/emotionController");

router.post("/detect", detectEmotionFromText);

module.exports = router;
