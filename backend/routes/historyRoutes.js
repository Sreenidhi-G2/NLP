const express = require("express");
const router = express.Router();
const { getHistory, submitFeedback, deleteHistory } = require("../controllers/historyController");

router.get("/", getHistory);
router.patch("/:id/feedback", submitFeedback);
router.delete("/:id", deleteHistory);

module.exports = router;
