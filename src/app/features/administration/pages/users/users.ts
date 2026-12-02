import { Component,inject,signal } from '@angular/core';
import { UserApiService } from '../../services/user-api.service'
import { User } from '../../models/user.interface';

@Component({
  selector: 'app-users',
  imports: [],
  templateUrl: './users.html',
  styleUrl: './users.scss',
})


export class Users {
  private userApiService = inject(UserApiService);

  users = signal<User[]>([]);
  constructor() {
    this.userApiService
      .getUsers()
      .subscribe(users => {

        this.users.set(
          users
        );

      });
  }
}
