import { Injectable, inject } from '@angular/core';

import { Store } from '@ngrx/store';

import { addTask,toggleTask,moveToTrash,editTask,deleteForeverTask } from '../task.actions';

import { selectTasks,selectPendingTasks,selectCompletedTasks,selectTotalCount,selectPendingCount,selectCompletedCount} from '../selectors/task.selectors';

@Injectable({
  providedIn: 'root'
})
export class TaskFacade {

    private store = inject(Store);

    tasks$ = this.store.select(selectTasks);

    pendingTasks$ = this.store.select(selectPendingTasks);

    completedTasks$ = this.store.select(selectCompletedTasks);

    totalCount$ = this.store.select(selectTotalCount);
    pendingCount$ = this.store.select(selectPendingCount);
    completedCount$ = this.store.select(selectCompletedCount);
    

    addTask(titulo: string) {

        this.store.dispatch(
        addTask({
            title: titulo
            })
        );

    }

    toggleTask( id: number | string ) {

        this.store.dispatch(
            toggleTask({ id })
        );

    }

    moveToTrash( id: number | string ) {

        this.store.dispatch(
            moveToTrash({ id })
        );

    }

    editTask(
        id: number | string,
        titulo: string
        ) {

            this.store.dispatch(
                editTask({
                    id,
                    titulo
                })
            );

    }

    deleteTask(id: number | string){
        this.store.dispatch(
            deleteForeverTask({
                id: id
            })
        );
    }

}