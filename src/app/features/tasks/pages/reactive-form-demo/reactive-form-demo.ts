import { Component,inject,DestroyRef,signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged, map, switchMap, combineLatest,forkJoin } from 'rxjs';

import { ApiTaskService } from '../../../../core/services/api-task';
import { Task } from '../../../../core/models/task.interface';
import { tituloProhibidoValidator } from '../../../../shared/validators/titulo-prohibido.validator';

import { passwordsCoincidenValidator } from '../../../../shared/validators/passwords-coinciden.validator';
import { HighlightDirective } from '../../../../shared/directives/highlight.directive';
import { CanComponentDeactivate } from '../../../../core/guards/pending-changes.guard';

import { Store } from '@ngrx/store';

import { selectTotalCount, selectPendingCount, selectCompletedCount } from '../../store/selectors/task.selectors';

import { AppState } from '../../store/task.state';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { toSignal,toObservable } from '@angular/core/rxjs-interop';


@Component({
  selector: 'app-reactive-form-demo',
  imports: [
    ReactiveFormsModule,
    HighlightDirective
],
  templateUrl: './reactive-form-demo.html',
  styleUrl: './reactive-form-demo.scss'
})


export class ReactiveFormDemo implements CanComponentDeactivate{
  private destroyRef = inject(DestroyRef);
  private store = inject(Store<AppState>);

  contadorDemo = signal(0);
  contadorDemo$ = toObservable( this.contadorDemo );

  totalSignal = toSignal(

    this.store.select(
      selectTotalCount
    ),

    {
      initialValue: 0
    }

  );

  canDeactivate(): boolean {

    if (
      this.taskForm.dirty
    ) {

      return confirm(
        'Hay cambios sin guardar. ¿Deseas salir?'
      );

    }

    return true;

  }

  
  private fb = inject(FormBuilder);
  private apiTaskService = inject(ApiTaskService);
  resultados: Task[] = [];
  
  taskForm = this.fb.group({

    titulo: [

      '',

      [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(50),
        tituloProhibidoValidator
      ]

    ]

  });

  registroForm = this.fb.group(
  {
    password: [
      '',
      Validators.required
    ],

    confirmPassword: [
      '',
      Validators.required
    ]
  },

  {
    validators:
      passwordsCoincidenValidator
  }
);
  constructor() {

    combineLatest({

      total :
        this.store.select(
          selectTotalCount
        ),

      pendientes:
        this.store.select(
          selectPendingCount
        ),

      completadas:
        this.store.select(
          selectCompletedCount
      )

    }).subscribe(resultado => {

        console.log(resultado);

      });

    forkJoin({

      tareas:
        this.apiTaskService
          .getTasks(),

      tareas2:
        this.apiTaskService
          .getTasks()

      })
      .subscribe(resultado => {

        console.log(resultado);

      });
    
    this.taskForm.valueChanges.pipe(

      map(value => value.titulo ?? ''),

      debounceTime(1000),
      
      takeUntilDestroyed( this.destroyRef ),

      distinctUntilChanged(),

      switchMap(texto =>

      this.apiTaskService
          .getTasks()
          .pipe(

            map(tasks =>

              tasks.filter(task =>
                task.titulo
                    .toLowerCase()
                    .includes(
                        texto.toLowerCase()
                    )
              )

            )

          )

      )

    ).subscribe(tasks => {
        
        this.resultados = tasks;

      });

    this.contadorDemo$
      .subscribe(valor => {

        console.log(
          'Signal convertido:',
          valor
        );

      });

  }

  onSubmit() {

    if (this.taskForm.invalid) {
      return;
    }

    console.log(
      this.taskForm.value
    );

  }

  incrementar() {

    this.contadorDemo.update(
      v => v + 1
    );

  }
}
