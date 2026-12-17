
export interface Todo {
    id: number;
    title: string;
    description: string;
    labels: string[];
    isPinned: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface TrashedTodo extends Todo {
    deletedAt: Date;
}
