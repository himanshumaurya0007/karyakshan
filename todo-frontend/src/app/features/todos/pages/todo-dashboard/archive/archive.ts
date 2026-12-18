import { Component, computed, inject } from "@angular/core";

import { TodoCard } from "../../../components/todo-card/todo-card";

import { TodoService } from "../../../services/todo.service";

@Component ({
    selector: 'app-archive',
    standalone: true,
    imports: [TodoCard],
    templateUrl: './archive.html',
    styleUrl: './archive.scss',
})

export class Archive {
    private readonly todoService = inject(TodoService);

    archiveTodos = computed(() =>
        this.todoService.todos().filter(todo => todo.isArchived)
    );

    unarchiveTodo(id: number): void {
        this.todoService.unarchiveTodo(id);
    }
}