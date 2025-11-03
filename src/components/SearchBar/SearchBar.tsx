import { ChangeEvent, useState } from "react";
import { useDispatch } from "react-redux";
import { getBoard } from "../../redux/boards/operations";
import styles from "./SearchBar.module.css";
import { openBoardModal } from "../../redux/global/globalSlice";
import { AppDispatch } from "../../redux/store";

function SearchBar() {
  const [boardId, setBoardId] = useState<string>("");
  const dispatch = useDispatch<AppDispatch>();

  const handleSearch = () => {
    if (boardId.trim()) dispatch(getBoard(boardId));
  };

  const handleAddBoard = () => {
    dispatch(openBoardModal(false));
  };
  return (
    <div className="container">
      <div className={styles.searchbar}>
        <input
          className={styles.input}
          value={boardId}
          name="boardId"
          type="text"
          onChange={(e: ChangeEvent<HTMLInputElement>) => setBoardId(e.target.value)}
          placeholder="Enter Board ID"
        />
        <button className={styles.button} onClick={handleSearch}>
          Search
        </button>
        <button className={styles.button} onClick={handleAddBoard}>
          Add Board
        </button>
      </div>
    </div>
  );
}

export default SearchBar;
