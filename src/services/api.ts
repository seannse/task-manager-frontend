import axios, { AxiosRequestConfig } from "axios";
import { IBoard, ITask } from "../types/types";

const BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";
axios.defaults.baseURL = BASE;

export const fetchBoard = async (boardId: string): Promise<IBoard> => {
  const { data } = await axios.get(`/api/boards/${boardId}`);
  return data.data as IBoard;
};

export const postBoard = async (board: { name?: string }): Promise<IBoard> => {
  const { data } = await axios.post("/api/boards", board);
  return data.data as IBoard;
};

export const deleteBoard = async (boardId: string): Promise<IBoard | null> => {
  const { data } = await axios.delete(`/api/boards/${boardId}`);
  return data.data as IBoard | null;
};

export const updateBoard = async ({
  boardId,
  ...boardData
}: { boardId: string } & Partial<IBoard>): Promise<IBoard> => {
  const { data } = await axios.put(`/api/boards/${boardId}`, boardData);
  return data.data as IBoard;
};

export const postTask = async (
  boardId: string,
  task: Omit<ITask, "_id" | "boardId">,
): Promise<ITask> => {
  const { data } = await axios.post(`/api/boards/${boardId}/tasks`, task);
  return data.data.task as ITask;
};

export const deleteTask = async (boardId: string, taskId: string): Promise<ITask> => {
  const { data } = await axios.delete(`/api/boards/${boardId}/tasks/${taskId}`);
  return data.data.task as ITask;
};

export const updateTask = async (
  boardId: string,
  taskId: string,
  taskData: Partial<ITask>,
): Promise<ITask> => {
  const { data } = await axios.put(`/api/boards/${boardId}/tasks/${taskId}`, taskData);
  return data.data.task as ITask;
};

// export const fetchBoard = async (boardId: string): Promise<IBoard> => {
//   const { data } = await axios.get(`/api/boards/${boardId}`);
//   return data.data as IBoard;
// };

// export const postBoard = async (board: { name: string }): Promise<IBoard> => {
//   const { data } = await axios.post("/api/boards", board);
//   return data.data as IBoard;
// };

// export const deleteBoard = async (boardId: string): Promise<IBoard | null> => {
//   const { data } = await axios.delete(`/api/boards/${boardId}`);
//   return data.data as IBoard | null;
// };

// export const updateBoard = async (params: {
//   boardId: string;
//   name?: string;
// }): Promise<IBoard> => {
//   const { boardId, ...boardData } = params;
//   const { data } = await axios.put(`/api/boards/${boardId}`, boardData);
//   return data.data as IBoard;
// };

// ------------------- Універсальна generic-функція -------------------
// export async function request<T, U = unknown>(
//   method: "get" | "post" | "put" | "delete",
//   url: string,
//   body?: U,
//   config?: AxiosRequestConfig
// ): Promise<T> {
//   const response = await axios.request<T>({
//     method,
//     url,
//     data: body,
//     ...config,
//   });

//   return response.data.data as T;
// }

// // ------------------- BOARDS -------------------
// export const fetchBoard = (boardId: string) =>
//   request<IBoard>("get", `/api/boards/${boardId}`);

// export const postBoard = (board: { name: string }) =>
//   request<IBoard, { name: string }>("post", "/api/boards", board);

// export const deleteBoard = (boardId: string) =>
//   request<IBoard | null>("delete", `/api/boards/${boardId}`);

// export const updateBoard = (boardId: string, data: Partial<IBoard>) =>
//   request<IBoard, Partial<IBoard>>("put", `/api/boards/${boardId}`, data);

// // ------------------- TASKS -------------------
// export const postTask = (boardId: string, task: ITask) =>
//   request<ITask, ITask>("post", `/api/boards/${boardId}/tasks`, task);

// export const updateTask = (boardId: string, taskId: string, data: Partial<ITask>) =>
//   request<ITask, Partial<ITask>>("put", `/api/boards/${boardId}/tasks/${taskId}`, data);

// export const deleteTask = (boardId: string, taskId: string) =>
//   request<ITask>("delete", `/api/boards/${boardId}/tasks/${taskId}`);
