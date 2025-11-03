import { createSlice, isAnyOf, PayloadAction } from "@reduxjs/toolkit";
import {
  getBoard,
  addBoard,
  removeBoard,
  updateBoard,
  addTask,
  removeTask,
  updateTask,
} from "./operations.js";
import { IBoard, IErrorType, ITask } from "../../types/types";

interface BoardsState {
  currentBoard: IBoard | null;
  isLoading: boolean;
  error: IErrorType | null;
}

const initialState: BoardsState = {
  currentBoard: null,
  isLoading: false,
  error: null,
};

const extraActions = [
  getBoard,
  addBoard,
  removeBoard,
  updateBoard,
  addTask,
  removeTask,
  updateTask,
];

const getActions = (type: "pending" | "fulfilled" | "rejected") =>
  extraActions.map((action) => action[type]);

const handlePending = (state: BoardsState) => {
  state.isLoading = true;
  state.error = null;
};

const handleRejected = (state: BoardsState, { payload }: PayloadAction<any>) => {
  state.isLoading = false;
  state.error = payload?.message
    ? { message: payload.message }
    : { message: "Something went wrong" };
};

const handleFulfilled = (state: BoardsState) => {
  state.isLoading = false;
};

const boardsSlice = createSlice({
  name: "boards",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getBoard.fulfilled, (state, { payload }: PayloadAction<IBoard>) => {
        state.currentBoard = payload;
      })
      .addCase(addBoard.fulfilled, (state, { payload }: PayloadAction<IBoard>) => {
        state.currentBoard = payload;
      })
      .addCase(removeBoard.fulfilled, (state) => {
        state.currentBoard = null;
      })
      .addCase(updateBoard.fulfilled, (state, { payload }: PayloadAction<IBoard>) => {
        state.currentBoard = payload;
      })
      .addCase(addTask.fulfilled, (state, { payload }: PayloadAction<ITask>) => {
        if (state.currentBoard && state.currentBoard.tasks) {
          state.currentBoard.tasks.push(payload);
        }
      })
      .addCase(updateTask.fulfilled, (state, { payload }: PayloadAction<ITask>) => {
        if (state.currentBoard && state.currentBoard.tasks) {
          const index = state.currentBoard.tasks.findIndex((t) => t._id === payload._id);
          if (index !== -1) state.currentBoard.tasks[index] = payload;
        }
      })
      .addCase(removeTask.fulfilled, (state, { payload }: PayloadAction<ITask>) => {
        if (state.currentBoard && state.currentBoard.tasks) {
          state.currentBoard.tasks = state.currentBoard.tasks.filter((t) => t._id !== payload._id);
        }
      })
      .addMatcher(isAnyOf(...getActions("pending")), handlePending)
      .addMatcher(isAnyOf(...getActions("fulfilled")), handleFulfilled)
      .addMatcher(isAnyOf(...getActions("rejected")), handleRejected);
  },
});

export const boardsReducer = boardsSlice.reducer;
