import { IBoard, IErrorType } from "../types/types";
import type { RootState } from "./store";

export const selectBoard = (state: RootState): IBoard | null => state.boards.currentBoard;
export const selectLoading = (state: RootState) => state.boards.isLoading;
export const selectError = (state: RootState): IErrorType | null => state.boards.error;
export const selectIsBoardModalOpen = (state: RootState) => state.global.isBoardModalOpen;
export const selectIsTaskModalOpen = (state: RootState) => state.global.isTaskModalOpen;
export const selectIsEditingBoardModal = (state: RootState) => state.global.isEditingBoardModal;
export const selectEditingTask = (state: RootState) => state.global.editingTask;
