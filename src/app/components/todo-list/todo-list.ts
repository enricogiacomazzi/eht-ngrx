import { Component, inject, signal } from '@angular/core';
import { TodoModel } from '../../models/todo-model';
import { TodoListItem } from '../todo-list-item/todo-list-item';
import { Store } from '@ngrx/store';
import { todoActions, todosFeature } from '../../state/todos/todos.state';
import { TodoListAdd } from "../todo-list-add/todo-list-add";

@Component({
  selector: 'ng-todo-list',
  imports: [TodoListItem, TodoListAdd],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss'
})
export class TodoList {
  private store = inject(Store);
  protected todos = this.store.selectSignal(todosFeature.selectTodos);

  constructor() {
    this.store.dispatch(todoActions.load());
  }

  toggle(todo: TodoModel) {
    this.store.dispatch(todoActions.toggle({todoId: todo.id}));
  }

  remove(todo: TodoModel) {
    this.store.dispatch(todoActions.remove({todoId: todo.id}));
  }


  showAdd() {
    this.store.dispatch(todoActions.showAdd());
  }
}
