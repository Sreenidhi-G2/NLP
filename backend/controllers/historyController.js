const History = require("../models/History");

/**
 * GET /api/history
 * Returns recent recommendation history (last 20 entries)
 */
const getHistory = async (req, res, next) => {
  try {
    const { sessionId, page = 1, limit = 10 } = req.query;
    const query = sessionId ? { sessionId } : {};

    const history = await History.find(query)
      .sort({ createdAt: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit))
      .select("-songs.previewUrl"); // trim response size

    const total = await History.countDocuments(query);

    res.json({
      success: true,
      history,
      pagination: { total, page: parseInt(page), pages: Math.ceil(total / parseInt(limit)) },
    });
  } catch (err) {
    next(err);
  }
};

/**
 * PATCH /api/history/:id/feedback
 * Body: { feedback: 'liked' | 'disliked' }
 */
const submitFeedback = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { feedback } = req.body;

    if (!["liked", "disliked"].includes(feedback)) {
      return res.status(400).json({ error: "Feedback must be 'liked' or 'disliked'." });
    }

    const entry = await History.findByIdAndUpdate(
      id,
      { feedback },
      { new: true }
    );

    if (!entry) return res.status(404).json({ error: "History entry not found." });

    res.json({ success: true, feedback: entry.feedback });
  } catch (err) {
    next(err);
  }
};

/**
 * DELETE /api/history/:id
 */
const deleteHistory = async (req, res, next) => {
  try {
    await History.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Entry deleted." });
  } catch (err) {
    next(err);
  }
};

module.exports = { getHistory, submitFeedback, deleteHistory };
