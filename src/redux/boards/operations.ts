import { createAsyncThunk } from "@reduxjs/toolkit";
import * as api from "../../services/api";
import { IBoard, ITask, IErrorType } from "../../types/types";

interface UpdateBoardPayload {
  boardId: string;
  name: string;
}

interface UpdateBoardPayload {
  boardId: string;
  name: string;
}

export const getBoard = createAsyncThunk<IBoard, string, { rejectValue: IErrorType }>(
  "boards/fetchBoard",
  async (id, thunkApi) => {
    try {
      const result = await api.fetchBoard(id);
      return result;
    } catch (error: any) {
      return thunkApi.rejectWithValue({
        message: error.response?.data?.message || error.message || "Something went wrong",
      });
    }
  },
);

export const addBoard = createAsyncThunk<IBoard, UpdateBoardPayload, { rejectValue: IErrorType }>(
  "boards/postBoard",
  async (board, thunkApi) => {
    try {
      const data = await api.postBoard(board);
      return data;
    } catch (error: any) {
      return thunkApi.rejectWithValue({
        message: error.response?.data?.message || error.message || "Something went wrong",
      });
    }
  },
);

export const removeBoard = createAsyncThunk<IBoard | null, string, { rejectValue: IErrorType }>(
  "boards/deleteBoard",
  async (board, thunkApi) => {
    try {
      const data = await api.deleteBoard(board);
      return data;
    } catch (error: any) {
      return thunkApi.rejectWithValue({
        message: error.response?.data?.message || error.message || "Something went wrong",
      });
    }
  },
);

export const updateBoard = createAsyncThunk<
  IBoard,
  UpdateBoardPayload,
  { rejectValue: IErrorType }
>("boards/editBoard", async (board, thunkApi) => {
  try {
    const data = await api.updateBoard(board);
    return data;
  } catch (error: any) {
    return thunkApi.rejectWithValue({
      message: error.response?.data?.message || error.message || "Something went wrong",
    });
  }
});

export const addTask = createAsyncThunk<
  ITask,
  { boardId: string; newTask: Omit<ITask, "_id" | "boardId"> },
  { rejectValue: IErrorType }
>("boards/addTask", async ({ boardId, newTask }, thunkApi) => {
  try {
    const data = await api.postTask(boardId, newTask);
    return data;
  } catch (error: any) {
    return thunkApi.rejectWithValue({
      message: error.response?.data?.message || error.message || "Something went wrong",
    });
  }
});

export const updateTask = createAsyncThunk<
  ITask,
  { boardId: string; taskId: string; updatedTask: Partial<ITask> },
  { rejectValue: IErrorType }
>("boards/updateTask", async ({ boardId, taskId, updatedTask }, thunkApi) => {
  try {
    const data = await api.updateTask(boardId, taskId, updatedTask);
    return data;
  } catch (error: any) {
    return thunkApi.rejectWithValue({
      message: error.response?.data?.message || error.message || "Something went wrong",
    });
  }
});

export const removeTask = createAsyncThunk<
  ITask,
  { boardId: string; taskId: string },
  { rejectValue: IErrorType }
>("board/deleteTask", async ({ boardId, taskId }, thunkApi) => {
  try {
    const data = await api.deleteTask(boardId, taskId);
    return data;
  } catch (error: any) {
    return thunkApi.rejectWithValue({
      message: error.response?.data?.message || error.message || "Something went wrong",
    });
  }
});
