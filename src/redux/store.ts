import { configureStore } from "@reduxjs/toolkit";
import { boardsReducer } from "./boards/boardSlice";
import { globalReducer } from "./global/globalSlice";

const store = configureStore({
  reducer: {
    global: globalReducer,
    boards: boardsReducer,
  },
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
