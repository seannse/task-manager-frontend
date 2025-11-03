import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface GlobalState {
  isBoardModalOpen: boolean;
  isTaskModalOpen: boolean;
  isEditingBoardModal: boolean;
  editingTask: any | null; // поки залишимо any, пізніше можна конкретизувати
}

const initialState: GlobalState = {
  isBoardModalOpen: false,
  isTaskModalOpen: false,
  isEditingBoardModal: false,
  editingTask: null,
};

const globalSlice = createSlice({
  name: "global",
  initialState,
  reducers: {
    openBoardModal: (state, { payload }: PayloadAction<boolean>) => {
      state.isBoardModalOpen = true;
      state.isEditingBoardModal = payload;
    },
    closeBoardModal: (state) => {
      state.isBoardModalOpen = false;
    },
    openTaskModal: (state, { payload }: PayloadAction<any | null>) => {
      state.isTaskModalOpen = true;
      state.editingTask = payload || null;
    },
    closeTaskModal: (state) => {
      state.isTaskModalOpen = false;
      state.editingTask = null;
    },
  },
});

export const { openBoardModal, closeBoardModal, openTaskModal, closeTaskModal } =
  globalSlice.actions;

export const globalReducer = globalSlice.reducer;
