import { Component, input, output } from '@angular/core';
import { TodoModel } from '../../models/todo-model';

@Component({
  selector: 'ng-todo-list-item',
  imports: [],
  templateUrl: './todo-list-item.html',
  styleUrl: './todo-list-item.scss'
})
export class TodoListItem {
  todo = input.required<TodoModel>();
  toggleTodo = output<void>();
  removeTodo = output<void>();
}
