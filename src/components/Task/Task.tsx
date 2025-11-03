import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";
import styles from "./Task.module.css";
import { DraggableProvided } from "@hello-pangea/dnd";
import { ITask } from "../../types/types";

interface TaskProps {
  task: ITask;
  innerRef: DraggableProvided["innerRef"];
  draggableProps: DraggableProvided["draggableProps"];
  dragHandleProps: DraggableProvided["dragHandleProps"];
  onEdit: () => void;
  onDelete: () => void;
}
function Task({ task, innerRef, draggableProps, dragHandleProps, onEdit, onDelete }: TaskProps) {
  return (
    <div ref={innerRef} {...draggableProps} {...dragHandleProps} className={styles.task}>
      <h4>{task.title}</h4>
      <p>{task.description}</p>
      <div className={styles.taskButtons}>
        <button className={styles.editBtn} onClick={onEdit}>
          <FaRegEdit />
        </button>
        <button className={styles.deleteBtn} onClick={onDelete}>
          <RiDeleteBin6Line />
        </button>
      </div>
    </div>
  );
}

export default Task;
