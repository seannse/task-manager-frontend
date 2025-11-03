import { Notify } from "notiflix";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import { Board, BoardModal, SearchBar, Loader } from "./components";
import { selectBoard, selectError, selectIsBoardModalOpen, selectLoading } from "./redux/selectors";

function App() {
  const currentBoard = useSelector(selectBoard);
  const isLoading = useSelector(selectLoading);
  const error = useSelector(selectError);
  const isboardModalOpen = useSelector(selectIsBoardModalOpen);

  useEffect(() => {
    if (!error) return;
    Notify.failure(error.message);
  }, [error]);

  return (
    <>
      <SearchBar />
      {isLoading && <Loader />}
      {currentBoard && <Board />}
      {isboardModalOpen && <BoardModal />}
    </>
  );
}

export default App;
