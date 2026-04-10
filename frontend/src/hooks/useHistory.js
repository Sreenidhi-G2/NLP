import { useState, useCallback } from "react";
import { musicAPI } from "../services/api";

export const useHistory = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchHistory = useCallback(async (page = 1) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await musicAPI.getHistory(page);
      setHistory(data.history);
    } catch (err) {
      setError("Failed to load history.");
    } finally {
      setLoading(false);
    }
  }, []);

  const deleteEntry = useCallback(async (id) => {
    try {
      await musicAPI.deleteHistory(id);
      setHistory((prev) => prev.filter((h) => h._id !== id));
    } catch (err) {
      console.error("Delete error:", err);
    }
  }, []);

  return { history, loading, error, fetchHistory, deleteEntry };
};
