import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { Store } from "@ngrx/store";
import {concatLatestFrom} from '@ngrx/operators'
import { catchError, filter, first, map, Observable, of, switchMap, tap, withLatestFrom } from "rxjs";
import { todoActions, todosFeature } from "./todos.state";
import { TodoService } from "../../services/todo.service";
import { TodoModel, TodoModelId } from "../../models/todo-model";



@Injectable({
    providedIn: 'root'
})
export class TodoEffects {
    private actions$ = inject(Actions);
    private store = inject(Store);
    private ts = inject(TodoService);

    loadTodo$ = createEffect(() => {
        return this.actions$.pipe(
            ofType(todoActions.load),
            switchMap(() => this.ts.getTodos().pipe(
                map(todos => todoActions.loadSuccess({todos})),
                catchError(e => of(todoActions.loadFailure({error: e})))
            )),
            
        )
    }, {dispatch: true});


    addTodo$ = createEffect(() => this.actions$.pipe(
        ofType(todoActions.add),
        switchMap(({todo}) => this.ts.addTodo(todo).pipe(
            map(todo => todoActions.addSuccess({todo})),
            catchError(e => of(todoActions.addFailure({error: e})))
        ))
    ));

    toggleTodo$ = createEffect(() => this.actions$.pipe(
        ofType(todoActions.toggle),
        concatLatestFrom(({todoId}) => this.getTodoById(todoId)),
        map(([_, t]) => ({...t, completed: !t.completed})),
        switchMap(t => this.ts.editTodo(t).pipe(
            map(todo => todoActions.editSuccess({todo})),
            catchError(e => of(todoActions.editFailure({error: e})))
        )),
    ));

    removeTodo$ = createEffect(() => this.actions$.pipe(
        ofType(todoActions.remove),
        switchMap(({todoId}) => this.ts.removeTodo(todoId).pipe(
            catchError(e => of(null)),
            map(() => todoActions.load())
            // map(() => todoActions.removeSuccess({todoId})),
            // catchError(e => of(todoActions.removeFailure({error: e})))
        ))
    ));

    private getTodoById(todoId: TodoModelId): Observable<TodoModel> {
        return this.store.select(todosFeature.selectTodos).pipe(map(
            todos => todos.find(t => t.id === todoId)!
        ));
    }

}