import { Component, inject } from '@angular/core';
import { AuthService } from '../../../../core/services/auth';
import { TaskList } from '../../components/task-list/task-list';
import { AsyncPipe } from '@angular/common';


import { take } from 'rxjs';

import { TaskFacade } from '../../store/facades/tasks.facade'

@Component({
  selector: 'app-pending-tasks',
  standalone: true,
  imports: [
    TaskList,
    AsyncPipe
  ],
  templateUrl: './pending-tasks.html',
})
export class PendingTasks {



  private taskFacade = inject(TaskFacade);

  authService = inject(AuthService);

  totalCount$ = this.taskFacade.totalCount$;
  pendingCount$ = this.taskFacade.pendingCount$;
  completedCount$ = this.taskFacade.completedCount$;

  tasks$ = this.taskFacade.tasks$;
  pendingTasks$ = this.taskFacade.pendingTasks$;
  completedTasks$ = this.taskFacade.completedTasks$

  probarNgRx() {
    this.taskFacade.addTask(
      'Nueva tarea'
    );
  }

  onToggleCompletada(id: number | string) {

    this.taskFacade
      .toggleTask(id);

  }

  onEliminarTarea(id: number | string) {

    this.taskFacade
      .moveToTrash(id);

  }

  borrarPrimera() {

    this.tasks$
      .pipe(take(1))
      .subscribe(tasks => {

        if (tasks.length > 0) {
          this.taskFacade
          .moveToTrash(tasks[0].id);

        }

      });

  }

  togglePrimera() {

    this.tasks$
      .pipe(take(1))
      .subscribe(tasks => {

        if (tasks.length > 0) {
          this.taskFacade
            .toggleTask(tasks[0].id);

        }

      });

  }

  editarPrimera() {

    this.tasks$
      .pipe(take(1))
      .subscribe(tasks => {

        if (tasks.length > 0) {

          this.taskFacade
            .editTask(tasks[0].id,'Editada con NgRx');

        }

      });

  }

}