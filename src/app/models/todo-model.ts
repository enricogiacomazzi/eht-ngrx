

export interface TodoModel {
    id: string;
    text: string;
    completed: boolean;
}


export type AddedTodo = Omit<TodoModel, 'id'>;

export type TodoModelId = Pick<TodoModel, 'id'>['id'];