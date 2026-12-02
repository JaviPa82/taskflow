import { Component,inject,signal } from '@angular/core';
import { UserApiService } from '../../services/user-api.service'
import { User } from '../../models/user.interface';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-users',
  imports: [ReactiveFormsModule],
  templateUrl: './users.html',
  styleUrl: './users.scss',
})


export class Users {

  private userApiService = inject(UserApiService);

  users = signal<User[]>([]);

  private fb =
  inject(FormBuilder);

  userForm =
    this.fb.group({

      nombre: [
        '',
        [
          Validators.required,
          Validators.minLength(3)
        ]
      ],

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ]

    });
  constructor() {
    this.userApiService
      .getUsers()
      .subscribe(users => {

        this.users.set(
          users
        );

      });
  }

  crearUsuario() {

    if (
      this.userForm.invalid
    ) {
      return;
    }

    const formValue = this.userForm.getRawValue();

    this.userApiService
      .crearUsuario({

        nombre:
          formValue.nombre ?? '',

        email:
          formValue.email ?? '',

        activo: true,

        fechaCreacion:
          new Date()
            .toISOString()

      })
      .subscribe(user => {

        this.users.update(
          users => [

            ...users,
            user

          ]
        );

        this.userForm.reset();

      });

  }

}
