import { Component,inject,HostListener } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { debounceTime, distinctUntilChanged, map, switchMap, of } from 'rxjs';

import { ApiTaskService } from '../../../../core/services/api-task';
import { Task } from '../../../../core/models/task.interface';
import { tituloProhibidoValidator } from '../../../../shared/validators/titulo-prohibido.validator';

import { passwordsCoincidenValidator } from '../../../../shared/validators/passwords-coinciden.validator';
import { HighlightDirective } from '../../../../shared/directives/highlight.directive';
import { CanComponentDeactivate } from '../../../../core/guards/pending-changes.guard';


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
    
    this.taskForm.valueChanges.pipe(

      map(value => value.titulo ?? ''),

      debounceTime(1000),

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

  }

  onSubmit() {

    if (this.taskForm.invalid) {
      return;
    }

    console.log(
      this.taskForm.value
    );

  }

  
}
