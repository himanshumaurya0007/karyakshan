import { Component, computed, inject } from "@angular/core";

import { TodoCard } from "../../../components/todo-card/todo-card";

import { TodoService } from "../../../services/todo.service";

@Component({
    selector: 'app-pinned',
    standalone: true,
    imports: [TodoCard],
    templateUrl: './pinned.html',
    styleUrl: 'pinned.scss',
})

export class Pinned {
    private readonly todoService = inject(TodoService);

    pinnedTodos = computed(() =>
        this.todoService.todos().filter(todo => todo.isPinned)
    );

    togglePinTodo(id: number): void {
        this.todoService.togglePin(id);
    }
}