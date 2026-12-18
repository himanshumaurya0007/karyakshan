import { Routes } from '@angular/router';

import { MainLayout } from './layout/main-layout/main-layout';

import { TodoDashboard } from './features/todos/pages/todo-dashboard/todo-dashboard';

import { Trash } from './features/todos/pages/todo-dashboard/trash/trash';

import { Pinned } from './features/todos/pages/todo-dashboard/pinned/pinned';

import { Archive } from './features/todos/pages/todo-dashboard/archive/archive';

export const routes: Routes = [
    {
        path: '',
        component: MainLayout,
        children: [
            {
                path: '',
                redirectTo: 'todos',
                pathMatch: 'full',
            },
            {
                path: 'todos',
                component: TodoDashboard,
            },
            {
                path: 'trash',
                component: Trash,
            },
            {
                path: 'pinned',
                component: Pinned
            },
            {
                path: 'archive',
                component: Archive
            },
        ],
    },
    {
        path: '**',
        redirectTo: 'todos',
    },
];