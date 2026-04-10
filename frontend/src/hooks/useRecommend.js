import { useCallback } from "react";
import { musicAPI } from "../services/api";
import { useMusicContext } from "../context/MusicContext";

export const useRecommend = () => {
  const { state, dispatch } = useMusicContext();

  const recommend = useCallback(async (text) => {
    if (!text || text.trim().length < 2) return;
    dispatch({ type: "FETCH_START" });
    try {
      const { data } = await musicAPI.recommend(text.trim());
      dispatch({
        type: "FETCH_SUCCESS",
        payload: {
          emotion: data.emotion,
          songs: data.songs,
          historyId: data.historyId,
        },
      });
    } catch (err) {
      const msg =
        err.response?.data?.error || "Something went wrong. Please try again.";
      dispatch({ type: "FETCH_ERROR", payload: msg });
    }
  }, [dispatch]);

  const submitFeedback = useCallback(async (feedback) => {
    if (!state.historyId) return;
    try {
      await musicAPI.submitFeedback(state.historyId, feedback);
      dispatch({ type: "SET_FEEDBACK", payload: feedback });
    } catch (err) {
      console.error("Feedback error:", err);
    }
  }, [state.historyId, dispatch]);

  const clear = useCallback(() => dispatch({ type: "CLEAR" }), [dispatch]);

  return { ...state, recommend, submitFeedback, clear };
};
