import { configureStore } from "@reduxjs/toolkit";
import commentSlice from "./slices/CommentSlice";

export const store = configureStore({
  reducer: {
    commentsState: commentSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispacth = typeof store.dispatch;