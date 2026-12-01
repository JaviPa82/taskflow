import { inject } from '@angular/core';

import { ResolveFn } from '@angular/router';

import { Task } from '../models/task.interface';

import { ApiTaskService } from '../services/api-task';

export const apiTasksResolver:
    ResolveFn<Task[]> = () => {

    return inject(
        ApiTaskService
    ).getTasks();

};