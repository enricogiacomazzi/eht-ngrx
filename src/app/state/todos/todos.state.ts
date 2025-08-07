import { createActionGroup, createFeature, createReducer, emptyProps, on, props } from "@ngrx/store";
import { AddedTodo, TodoModel, TodoModelId } from "../../models/todo-model";
import { produce } from "immer";
import { nanoid } from "nanoid";

const featureName = 'todos';

type TodoState = {todos: Array<TodoModel>, addTodoModal: boolean};

const INITIAL_STATE: TodoState = {
    todos: [],
    addTodoModal: false
}

export const todoActions = createActionGroup({
    source: featureName,
    events: {
        load: emptyProps(),
        loadSuccess: props<{todos: TodoModel[]}>(),
        loadFailure: props<{error: any}>(),
        showAdd: emptyProps(),
        hideAdd: emptyProps(),
        add: props<{todo: AddedTodo}>(),
        addSuccess: props<{todo: TodoModel}>(),
        addFailure: props<{error: any}>(),
        toggle: props<{todoId: TodoModelId}>(),
        editSuccess: props<{todo: TodoModel}>(),
        editFailure: props<{error: any}>(),
        remove: props<{todoId: TodoModelId}>(),
        removeSuccess: props<{todoId: TodoModelId}>(),
        removeFailure: props<{error: any}>(),
    }
});

export const todosFeature = createFeature({
    name: featureName,
    reducer: createReducer(
        INITIAL_STATE,
        on(todoActions.loadSuccess, (s, {todos}) => produce(s, draft => {
            draft.todos = todos;
        })),
        on(todoActions.editSuccess, (s, {todo}) => produce(s, draft => {
            const index = draft.todos.findIndex(x => x.id === todo.id);
            if(index >= 0) {
                draft.todos[index] = todo;
            }
        })),
        on(todoActions.showAdd, (s) => produce(s, draft => {
            draft.addTodoModal = true;
        })),
        on(todoActions.hideAdd, (s) => produce(s, draft => {
            draft.addTodoModal = false;
        })),
        on(todoActions.addSuccess, (s, {todo}) => produce(s, draft => {
            draft.todos.push(todo);
            draft.addTodoModal = false;
        })),
        on(todoActions.removeSuccess, (s, {todoId}) => ({...s, todos: s.todos.filter(x => x.id !== todoId)}))

    )
})