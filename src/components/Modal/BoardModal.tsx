import { useDispatch, useSelector } from "react-redux";
import ModalWrapper from "./ModalWrapper";
import {
  selectBoard,
  selectIsBoardModalOpen,
  selectIsEditingBoardModal,
} from "../../redux/selectors.js";
import { addBoard, updateBoard } from "../../redux/boards/operations";
import { closeBoardModal } from "../../redux/global/globalSlice";
import { FormEvent } from "react";
import type { AppDispatch } from "../../redux/store";
import styles from "./ModalWrapper.module.css";

export default function BoardModal() {
  const currentBoard = useSelector(selectBoard);
  const isEditingBoardModal = useSelector(selectIsEditingBoardModal);
  const IsBoardModalOpen = useSelector(selectIsBoardModalOpen);
  const dispatch = useDispatch<AppDispatch>();

  const onClose = () => {
    dispatch(closeBoardModal());
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const target = e.target as typeof e.target & {
      name: { value: string };
      boardId?: { value: string };
    };
    const name = target.name.value;
    if (isEditingBoardModal && currentBoard) {
      dispatch(updateBoard({ boardId: currentBoard?.board.boardId, name }));
    } else {
      const boardId = target.boardId?.value;
      if (!boardId) return;
      dispatch(addBoard({ boardId, name }));
    }
    onClose();
  };

  return (
    <ModalWrapper onClose={onClose} isModalOpen={IsBoardModalOpen}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h3>{isEditingBoardModal ? "Edit Board" : "Add Board"}</h3>

        {!isEditingBoardModal && (
          <label>
            Board ID:
            <input name="boardId" type="text" required minLength={1} />
          </label>
        )}

        <label>
          Board Name:
          <input name="name" type="text" required minLength={2} />
        </label>

        <div className={styles.buttons}>
          <button type="submit">Save</button>
          <button type="button" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </ModalWrapper>
  );
}
