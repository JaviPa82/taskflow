import { Injectable, inject } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { Observable } from 'rxjs';

import { User }
  from '../models/user.interface';

@Injectable({
  providedIn: 'root'
})
export class UserApiService {

    private http =
        inject(HttpClient);

    private apiUrl =
        'http://localhost:3000/users';

    getUsers():
        Observable<User[]> {

        return this.http.get<
        User[]
        >(this.apiUrl);

    }
    crearUsuario(
        user: Omit<User, 'id'>
        ) {

        return this.http.post<User>(
            this.apiUrl,
            user
        );

    }

    updateUser(user: User) {

        return this.http.put<User>(
            `${this.apiUrl}/${user.id}`,
            user
        );

    }
    
    deleteUser(id: string) {

  return this.http.delete(
    `${this.apiUrl}/${id}`
  );

}
}