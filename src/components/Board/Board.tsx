import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import { useDispatch, useSelector } from "react-redux";
import { Task, TaskModal } from "../index.js";
import { updateTask, removeTask, addTask, removeBoard } from "../../redux/boards/operations.js";
import { openTaskModal, openBoardModal } from "../../redux/global/globalSlice.js";
import styles from "./Board.module.css";
import { selectBoard, selectEditingTask, selectIsTaskModalOpen } from "../../redux/selectors.js";
import { AppDispatch } from "../../redux/store.js";
import { IBoard, ITask } from "../../types/types.js";

type ColumnType = "todo" | "in progress" | "done";

function Board() {
  const dispatch = useDispatch<AppDispatch>();
  const currentBoard = useSelector(selectBoard);
  const isTaskModalOpen = useSelector(selectIsTaskModalOpen);
  const editingTask = useSelector(selectEditingTask);

  if (!currentBoard) return null;

  const { board } = currentBoard;
  const tasks = currentBoard.tasks || [];

  if (!board) return null;

  const columns: ColumnType[] = ["todo", "in progress", "done"];

  const handleDelete = (boardId: string) => {
    dispatch(removeBoard(boardId));
  };

  const handleAddTask = (status: ColumnType) => {
    dispatch(openTaskModal({ status }));
  };

  const handleEditTask = (task: ITask) => {
    dispatch(openTaskModal(task));
  };

  const handleDeleteTask = (taskId: string) => {
    dispatch(removeTask({ boardId: board.boardId, taskId }));
  };

  const handleUpdateTask = (taskId: string, updatedTask: Partial<ITask>) => {
    dispatch(updateTask({ boardId: board.boardId, taskId, updatedTask }));
  };

  const handleCreateTask = (newTask: Omit<ITask, "_id" | "boardId">) => {
    dispatch(addTask({ boardId: board.boardId, newTask }));
  };

  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;
    if (!destination || destination.droppableId === source.droppableId) return;

    const movedTask = tasks.find((t) => t._id === draggableId);
    if (!movedTask) return;

    const { title, description } = movedTask;

    dispatch(
      updateTask({
        boardId: board.boardId,
        taskId: draggableId,
        updatedTask: {
          title,
          description,
          status: destination.droppableId as ColumnType,
        },
      }),
    );
  };

  return (
    <main className="container">
      <h2>{board.name}</h2>
      <div className={styles.columns}>
        <DragDropContext onDragEnd={handleDragEnd}>
          {columns.map((column) => (
            <Droppable droppableId={column} key={column}>
              {(provided) => (
                <div className={styles.column} ref={provided.innerRef} {...provided.droppableProps}>
                  <h3>{column}</h3>
                  {tasks &&
                    tasks
                      .filter((task) => task.status === column)
                      .map((task, index) => (
                        <Draggable key={task._id} draggableId={task._id} index={index}>
                          {(prov) => (
                            <Task
                              task={task}
                              innerRef={prov.innerRef}
                              draggableProps={prov.draggableProps}
                              dragHandleProps={prov.dragHandleProps}
                              onEdit={() => handleEditTask(task)}
                              onDelete={() => handleDeleteTask(task._id)}
                            />
                          )}
                        </Draggable>
                      ))}
                  {provided.placeholder}
                  <button className={styles.board_btn} onClick={() => handleAddTask(column)}>
                    + Add Task
                  </button>
                </div>
              )}
            </Droppable>
          ))}
        </DragDropContext>

        {isTaskModalOpen && (
          <TaskModal
            task={editingTask}
            // boardId={board.boardId}
            onCreate={handleCreateTask}
            onUpdate={handleUpdateTask}
          />
        )}
      </div>
      <div className={styles.buttons}>
        <button className={styles.board_btn} onClick={() => dispatch(openBoardModal(true))}>
          Edit Board
        </button>
        <button className={styles.board_btn} onClick={() => handleDelete(board.boardId)}>
          Delete Board
        </button>
      </div>
    </main>
  );
}

export default Board;
