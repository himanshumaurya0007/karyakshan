
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Todo } from '../../models/todo.model';

@Component({
  selector: 'app-todo-card',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './todo-card.html',
  styleUrl: './todo-card.scss',
})
export class TodoCard {

  @Input({ required: true }) todo!: Todo;

  @Input() view: 'grid' | 'list' = 'grid';

  @Output() edit = new EventEmitter<Todo>();

  @Output() delete = new EventEmitter<number>();

  onEdit(): void {
    this.edit.emit(this.todo);
  }

  onDelete(): void {
    this.delete.emit(this.todo.id);
  }
}
