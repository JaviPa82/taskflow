import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Task, NuevaTask } from '../models/task.interface'
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiTaskService {

  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  getTasks() {
    console.log(environment);
    return this.http.get<Task[]>(
      this.apiUrl
    );
  }
  crearTarea(task: NuevaTask) {
    return this.http.post<Task>(
      this.apiUrl,
      task
    );
  }
  actualizarTarea(task: Task) {
      return this.http.put<Task>(
      `${this.apiUrl}/${task.id}`,
      task
    );
  }
  eliminarTarea(id: number|string) {
    return this.http.delete<Task>(
      `${this.apiUrl}/${id}`
    );
  }

  
}