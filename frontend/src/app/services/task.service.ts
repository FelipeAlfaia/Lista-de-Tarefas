import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private http = inject(HttpClient);

  private readonly apiUrl = 'http://localhost:8080/api/tarefas';

  private tasksSubject = new BehaviorSubject<Task[]>([]);

  tasks$ = this.tasksSubject.asObservable();

  constructor() {
    this.loadTasks();
  }

  private loadTasks(): void {
    this.http.get<Task[]>(this.apiUrl).subscribe({
      next: tasks => this.tasksSubject.next(tasks),
      error: error => console.error('Erro ao carregar tarefas:', error)
    });
  }

  getTasks(): Task[] {
    return this.tasksSubject.value;
  }

addTask(task: Omit<Task, 'id'>): void {

  const newTask = {
    ...task,
    completed: false
  };

  this.http.post<Task>(this.apiUrl, newTask).subscribe({
    next: () => this.loadTasks(),
    error: error => console.error('Erro ao adicionar tarefa:', error)
  });
}

  updateTask(updatedTask: Task): void {
    this.http.put<Task>(
      `${this.apiUrl}/${updatedTask.id}`,
      updatedTask
    ).subscribe({
      next: () => this.loadTasks(),
      error: error => console.error('Erro ao atualizar tarefa:', error)
    });
  }

  deleteTask(id: number): void {
    this.http.delete<void>(
      `${this.apiUrl}/${id}`
    ).subscribe({
      next: () => this.loadTasks(),
      error: error => console.error('Erro ao excluir tarefa:', error)
    });
  }

  toggleTask(id: number): void {
    const task = this.getTasks().find(task => task.id === id);

    if (task) {
      this.updateTask({
        ...task,
        completed: !task.completed
      });
    }
  }
}