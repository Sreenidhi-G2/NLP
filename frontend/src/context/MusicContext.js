import React, { createContext, useContext, useReducer } from "react";

const MusicContext = createContext(null);

const initialState = {
  loading: false,
  error: null,
  emotion: null,
  songs: [],
  historyId: null,
  history: [],
  feedback: null,
};

const reducer = (state, action) => {
  switch (action.type) {
    case "FETCH_START":
      return { ...state, loading: true, error: null, emotion: null, songs: [], feedback: null };
    case "FETCH_SUCCESS":
      return {
        ...state,
        loading: false,
        emotion: action.payload.emotion,
        songs: action.payload.songs,
        historyId: action.payload.historyId,
      };
    case "FETCH_ERROR":
      return { ...state, loading: false, error: action.payload };
    case "SET_FEEDBACK":
      return { ...state, feedback: action.payload };
    case "SET_HISTORY":
      return { ...state, history: action.payload };
    case "CLEAR":
      return { ...initialState, history: state.history };
    default:
      return state;
  }
};

export const MusicProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <MusicContext.Provider value={{ state, dispatch }}>
      {children}
    </MusicContext.Provider>
  );
};

export const useMusicContext = () => {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error("useMusicContext must be used within MusicProvider");
  return ctx;
};
