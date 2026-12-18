
import { Component, computed, inject, signal } from '@angular/core';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators,
} from '@angular/forms';

import { TodoCard } from '../../components/todo-card/todo-card';
import { Todo } from '../../models/todo.model';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-dashboard',
  standalone: true,
  imports: [TodoCard, ReactiveFormsModule],
  templateUrl: './todo-dashboard.html',
  styleUrl: './todo-dashboard.scss',
})
export class TodoDashboard {

  private readonly todoService = inject(TodoService);
  private readonly fb = inject(FormBuilder);

  viewMode = signal<'grid' | 'list'>('grid');
  sortBy = signal<'createdAt' | 'updatedAt'>('updatedAt');

  todos = this.todoService.todos;

  sortedTodos = computed(() => {
    return [...this.todoService.todos()].sort((a, b) => {
      // Pinned todos first
      if (a.isPinned !== b.isPinned) {
        return Number(b.isPinned) - Number(a.isPinned);
      }

      // Then sort by selected date
      return (
        b[this.sortBy()].getTime() -
        a[this.sortBy()].getTime()
      );
    });
  });

  isModalOpen = signal(false);

  // null means create mode; a number means edit mode
  editingTodoId = signal<number | null>(null);

  todoForm = this.fb.group({
    title: ['', [Validators.required, Validators.maxLength(100)]],
    description: ['', Validators.maxLength(1000)],
    labels: [''],
  });

  // CREATE MODE
  openCreateModal(): void {
    this.editingTodoId.set(null);

    this.todoForm.reset({
      title: '',
      description: '',
      labels: '',
    });

    this.isModalOpen.set(true);
  }

  // EDIT MODE
  openEditModal(todo: Todo): void {
    this.editingTodoId.set(todo.id);

    this.todoForm.patchValue({
      title: todo.title,
      description: todo.description,
      labels: todo.labels.join(', '),
    });

    this.isModalOpen.set(true);
  }

  closeModal(): void {
    this.isModalOpen.set(false);
    this.editingTodoId.set(null);
  }

  changeView(mode: 'grid' | 'list'): void {
    this.viewMode.set(mode);
  }

  changeSort(value: 'createdAt' | 'updatedAt'): void {
    this.sortBy.set(value);
  }

  // CREATE OR UPDATE
  saveTodo(): void {

    if (this.todoForm.invalid) {
      this.todoForm.markAllAsTouched();
      return;
    }

    const formValue = this.todoForm.getRawValue();

    const title = formValue.title?.trim() ?? '';

    if (!title) {
      this.todoForm.controls.title.setErrors({ required: true });
      return;
    }

    const todoData = {
      title,
      description: formValue.description?.trim() || '',
      labels: (formValue.labels || '')
        .split(',')
        .map(label => label.trim())
        .filter(label => label.length > 0),
    };

    const editingId = this.editingTodoId();

    if (editingId !== null) {
      this.todoService.updateTodo(editingId, todoData);
    } else {
      this.todoService.addTodo(todoData);
    }

    this.closeModal();
  }

  //Delete Mode

  deleteTodo(id: number): void {
    const confirmed = window.confirm(
      'Are you sure , you want to move this todo to Trash?'
    );
    if (!confirmed) return;

    this.todoService.deleteTodo(id);
  }

  //Pinned Mode
  togglePinTodo(id: number): void {
    this.todoService.togglePin(id);
  }

  //Archive Mode
  archiveTodo(id: number): void {
    this.todoService.archiveTodo(id);
  }
}
