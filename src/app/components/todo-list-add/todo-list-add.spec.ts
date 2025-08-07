import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoListAdd } from './todo-list-add';

describe('TodoListAdd', () => {
  let component: TodoListAdd;
  let fixture: ComponentFixture<TodoListAdd>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoListAdd]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodoListAdd);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
