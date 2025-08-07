import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { AddedTodo, TodoModel, TodoModelId } from "../models/todo-model";
import { HttpClient } from "@angular/common/http";

@Injectable({providedIn: 'root'})
export class TodoService {

    private http = inject(HttpClient);

    private baseUrl = 'http://localhost:3000/todos';

    getTodos(): Observable<TodoModel[]> {
        return this.http.get<TodoModel[]>(this.baseUrl);
    }

    getTodoById(todoId: TodoModelId): Observable<TodoModel> {
        return this.http.get<TodoModel>(this.baseUrl + `/${todoId}`);
    }

    addTodo(added: AddedTodo): Observable<TodoModel> {
        return this.http.post<TodoModel>(this.baseUrl, added);
    }


    editTodo(todo: TodoModel): Observable<TodoModel> {
        return this.http.put<TodoModel>(this.baseUrl + `/${todo.id}`, todo);
    }

    removeTodo(todoId: TodoModelId): Observable<any> {
        return this.http.delete(this.baseUrl + `/${todoId}`);
    }

}