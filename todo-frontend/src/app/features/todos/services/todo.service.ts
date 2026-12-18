import { Injectable, signal } from "@angular/core";
import { Todo, TrashedTodo } from "../models/todo.model";

@Injectable({
    providedIn: 'root',
})
export class TodoService {
    private readonly _todos = signal<Todo[]>([
        {
            id: 1,
            title: 'Complete Angular project',
            description: 'Build the frontend architecture and integrate the API with NestJS.',
            labels: ['Development', 'Important'],
            isPinned: true,
            createdAt: new Date('2026-12-10'),
            updatedAt: new Date('2026-12-17'),
        },
        {
            id: 2,
            title: 'Learn system design',
            description: 'Understand database architecture, caching and scalable applications.',
            labels: ['Learning'],
            isPinned: true,
            createdAt: new Date('2026-12-09'),
            updatedAt: new Date('2026-12-13'),
        },
        {
            id: 3,
            title: 'Read NestJS documentation',
            description: 'Explore modules, controllers,provides and dependency injection.',
            labels: ['Development'],
            isPinned: false,
            createdAt: new Date('2026-12-08'),
            updatedAt: new Date('2026-12-12'),
        },
        {
            id: 4,
            title: 'Update portfolio',
            description: 'Add recent project and improve the portfolio design.',
            labels: ['Personal'],
            isPinned: false,
            createdAt: new Date('2026-12-07'),
            updatedAt: new Date('2026-12-14'),
        },
        {
            id: 5,
            title: 'Practice JavaScript',
            description: 'Revise promise , closures, async/await and array methods.',
            labels: ['Learning', 'Important'],
            isPinned: false,
            createdAt: new Date('2026-12-06'),
            updatedAt: new Date('2026-12-14'),
        },
    ]);

    //Expose read-only signal to components
    readonly todos = this._todos.asReadonly();

    //Add a new todo
    addTodo(todo: Omit<Todo, 'id' | 'createdAt' | 'updatedAt' | 'isPinned'>): void {
        const now = new Date();

        const newTodo: Todo = {
            ...todo,
            id: Date.now(),
            isPinned: false,
            createdAt: now,
            updatedAt: now,
        };

        this._todos.update(current => [newTodo, ...current]);
    }

    //Edited State
    updateTodo(
        id: number,
        updates: Pick<Todo, 'title' | 'description' | 'labels'>
    ): void {
        this._todos.update(currentTodos =>
            currentTodos.map(todo =>
                todo.id === id
                    ? {
                        ...todo,
                        ...updates,
                        updatedAt: new Date(),
                    }
                    : todo
            )
        );
    }

    //Trash State
    private readonly _trash = signal<TrashedTodo[]>([]);

    readonly trash = this._trash.asReadonly();

    //Move todo to trash
    deleteTodo(id: number): void {
        const todo = this._todos().find(item => item.id === id);

        if (!todo) return;

        const trashedTodo: TrashedTodo = {
            ...todo,
            deletedAt: new Date(),
        };

        this._trash.update(current => [
            trashedTodo,
            ...current,
        ]);
    }

    //Restore todo from Trash
    restoreTodo(id: number): void {
        const todo = this._trash().find(item => item.id === id);

        if (!todo) return;

        const { deletedAt, ...restoreTodo } = todo;

        this._todos.update(current => [
            restoreTodo,
            ...current,
        ]);

        this._trash.update(current =>
            current.filter(item => item.id !== id)
        );
    }

    //Permanently delete todo
    permanentlyDeleteTodo(id: number): void {
        this._trash.update(current =>
            current.filter(item => item.id !== id)
        );
    }

    //Empty entire trash
    emptyTrash(): void {
        this._trash.set([]);
    }

    //Pinned tasks
    togglePin(id: number): void {
        this._todos.update(current =>
            current.map(todo =>
                todo.id === id
                    ? {
                        ...todo,
                        isPinned: !todo.isPinned,
                        updatedAt: new Date()
                    }
                    : todo
            )
        );
    }

    //Archive tasks
    archiveTodo(id: number): void {
        this._todos.update(current =>
            current.map(todo =>
                todo.id === id
                    ? {
                        ...todo,
                        isArchived: true,
                        updatedAt: new Date()
                    }
                    : todo
            )
        );
    }

    unarchiveTodo(id: number): void {
        this._todos.update(current =>
            current.map(todo =>
                todo.id === id
                    ? {
                        ...todo,
                        isArchived: false,
                        updatedAt: new Date()
                    }
                    : todo
            )
        );
    }
}