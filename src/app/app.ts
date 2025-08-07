import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CounterService } from './services/counter.service';
import { Warning } from "./components/warning/warning";
import { AsyncPipe } from '@angular/common';
import { Store } from '@ngrx/store';
import { selectCounterValue } from './state/counter/counter.selectors';
import { counterActions } from './state/counter/counter.actions';
import { TodoList } from "./components/todo-list/todo-list";
import { TodoService } from './services/todo.service';

@Component({
  selector: 'ng-root',
  imports: [RouterOutlet, Warning, AsyncPipe, TodoList],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  private store = inject(Store);
  protected value = this.store.selectSignal(selectCounterValue);
  protected cs = inject(CounterService);
  private ts = inject(TodoService);


  protected inc() {
    this.store.dispatch(counterActions.increment());
  }

  protected dec() {
    this.store.dispatch(counterActions.decrement());
  }

  protected setValue() {
    this.store.dispatch(counterActions.set({setValue: 44}));
  }

  protected tmp() {
    this.ts.getTodos().subscribe(x => {
      console.log('todos', x);
    })
  }

}
