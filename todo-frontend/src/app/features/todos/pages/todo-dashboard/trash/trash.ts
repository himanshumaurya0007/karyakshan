import { Component, computed, inject } from "@angular/core";
import { DatePipe } from "@angular/common";
import { TodoService } from "../../../services/todo.service";

@Component({
    selector: 'app-trash',
    standalone: true,
    imports: [DatePipe],
    templateUrl: './trash.html',
    styleUrl: './trash.scss'
})
export class Trash {
    private readonly todoService = inject(TodoService);

    trash = this.todoService.trash;

    trashedCount = computed(() => this.trash().length);

    restoreTodo(id: number): void {
        this.todoService.restoreTodo(id);
    }

    permanentlyDelete(id: number): void {
        const confirmed = window.confirm(
            'Permanently delete this todo? This action cannot be undone.'
        );

        if (confirmed) {
            this.todoService.permanentlyDeleteTodo(id);
        }
    }

    emptyTrash(): void {
        const confirmed = window.confirm(
            'Permanently delete all todos in Trash?'
        );
        if (confirmed) {
            this.todoService.emptyTrash();
        }
    }

    getRemainingDays(deletedAt: Date): number {
        const retentionMs = 30 * 24 * 60 * 60 * 1000;
        const expiryDate = new Date(deletedAt).getTime() + retentionMs;

        return Math.max(
            0,
            Math.ceil((expiryDate - Date.now()) / (24 * 60 * 60 * 1000))
        );
    }
}