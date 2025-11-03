import { useState, useEffect, FormEvent } from "react";
import ModalWrapper from "./ModalWrapper.js";
import styles from "./ModalWrapper.module.css";
import { useDispatch, useSelector } from "react-redux";
import { closeTaskModal } from "../../redux/global/globalSlice.js";
import { ITask } from "../../types/types.js";
import { selectIsTaskModalOpen } from "../../redux/selectors.js";

type NewTask = Omit<ITask, "_id" | "boardId">;

interface TaskModalProps {
  task: ITask | null;
  onCreate: (task: NewTask) => void;
  onUpdate: (taskId: string, updatedTask: Partial<ITask>) => void;
}

export default function TaskModal({ task, onCreate, onUpdate }: TaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const dispatch = useDispatch();
  const isTaskModalOpen = useSelector(selectIsTaskModalOpen);

  useEffect(() => {
    if (task && task.title) {
      setTitle(task.title);
      setDescription(task.description || "");
    } else {
      setTitle("");
      setDescription("");
    }
  }, [task]);

  const onClose = () => {
    dispatch(closeTaskModal());
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newTask: NewTask = {
      title,
      description,
      status: task?.status || "todo",
    };

    if (task && task._id) {
      onUpdate(task._id, newTask);
    } else {
      onCreate(newTask);
    }

    onClose();
  };

  return (
    <ModalWrapper onClose={onClose} isModalOpen={isTaskModalOpen}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <h3>{task && task._id ? "Edit Task" : "Add Task"}</h3>

        <label>
          Title:
          <input
            name="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            minLength={2}
            required
          />
        </label>

        <label>
          Description:
          <textarea
            name="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            minLength={2}
          />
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
