import { Component,inject,signal } from '@angular/core';
import { UserApiService } from '../../services/user-api.service'
import { User } from '../../models/user.interface';

import { FormBuilder, ReactiveFormsModule, Validators,FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    FormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatCardModule,
    MatListModule
  ],
  templateUrl: './users.html',
  styleUrl: './users.scss',
})


export class Users {

  private userApiService = inject(UserApiService);

  users = signal<User[]>([]);

  private fb =
  inject(FormBuilder);

  editingUser: User | null = null;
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
    this.loadUsers();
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

        alert('Usuario creado correctamente');
      });

  }
  editar(user: User) {

    this.editingUser = { ...user };

  }


  guardarEdicion() {

    if(!this.editingUser) {
      return;
    }

    this.userApiService
      .updateUser(this.editingUser)
      .subscribe(() => {

        this.loadUsers();

        this.editingUser = null;
       
        alert('Usuario actualizado correctamente');
      });

  }

  loadUsers() {

    this.userApiService
      .getUsers()
      .subscribe(users => {

        this.users.set(users);

      });

  }
  eliminarUsuario(id: string) {

    if (!confirm('¿Eliminar usuario?')) {
      return;
    }

    this.userApiService
      .deleteUser(id)
      .subscribe(() => {

        this.loadUsers();
        alert('Usuario eliminado correctamente');
      });

  }
}
