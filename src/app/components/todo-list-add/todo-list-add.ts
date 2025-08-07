import { Component, effect, ElementRef, inject, viewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Store } from '@ngrx/store';
import { todoActions, todosFeature } from '../../state/todos/todos.state';
import { AddedTodo, TodoModel } from '../../models/todo-model';

@Component({
  selector: 'ng-todo-list-add',
  imports: [ReactiveFormsModule],
  templateUrl: './todo-list-add.html',
  styleUrl: './todo-list-add.scss'
})
export class TodoListAdd {
  private store = inject(Store);
  protected show = this.store.selectSignal(todosFeature.selectAddTodoModal);
  private dialog = viewChild<ElementRef<HTMLDialogElement>>('dlg');

  constructor() {
    effect(() => {
      if(this.show()) {
        this.dialog()?.nativeElement.showModal();
      } else {
        this.dialog()?.nativeElement.close();
        this.frm.reset();
      }
    }) 
  }

  protected frm = inject(FormBuilder).group({
    text: ['', Validators.required]
  });


  protected add() {
    const todo: AddedTodo = {
      text: this.frm.value.text ?? '',
      completed: false
    };

    this.store.dispatch(todoActions.add({todo}));
  }


  protected close() {
    this.store.dispatch(todoActions.hideAdd());
  }
}
