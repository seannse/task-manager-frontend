export interface IBoardData {
  _id: string;
  boardId: string;
  name: string;
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface IBoard {
  board: IBoardData;
  tasks: ITask[];
}

export interface ITask {
  _id: string;
  boardId: string;
  title: string;
  description: string;
  status: "todo" | "in progress" | "done";
  createdAt?: string | Date;
  updatedAt?: string | Date;
}

export interface IErrorType {
  message: string;
}
