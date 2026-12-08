import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
import { Task } from '../models/task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private http = inject(HttpClient);

  private readonly apiUrl =
    'https://lista-tarefas-api-ru3e.onrender.com/api/tarefas';

  private tasksSubject = new BehaviorSubject<Task[]>([]);

  tasks$ = this.tasksSubject.asObservable();

  private pending = new Set<number>();
  private temporaryId = -1;

  constructor() {
    this.loadTasks();
  }

  private loadTasks(): void {
    this.http.get<Task[]>(this.apiUrl).subscribe({
      next: tasks => this.tasksSubject.next(tasks),
      error: error => console.error(
        'Erro ao carregar tarefas:', error
      )
    });
  }

  getTasks(): Task[] {
    return this.tasksSubject.value;
  }

  // Adicionar tarefa
  addTask(task: Omit<Task, 'id'>): void {

    const newTask = {
      ...task,
      completed: false
    };

    const tempId = this.temporaryId--;

    const temporaryTask: Task = {
      ...newTask,
      id: tempId
    };

    this.tasksSubject.next([
      ...this.getTasks(),
      temporaryTask
    ]);

    this.http.post<Task>(this.apiUrl, newTask).subscribe({
      next: savedTask => {
        this.tasksSubject.next(
          this.getTasks().map(t =>
            t.id === tempId ? savedTask : t
          )
        );
      },
      error: error => {
        this.tasksSubject.next(
          this.getTasks().filter(t => t.id !== tempId)
        );

        console.error('Erro ao adicionar tarefa:', error);
        alert('Não foi possível adicionar a tarefa.');
      }
    });
  }

  // Atualizar tarefa
  updateTask(updatedTask: Task): void {

    if (
      updatedTask.id < 0 ||
      this.pending.has(updatedTask.id)
    ) return;

    const previousTask = this.getTasks().find(
      t => t.id === updatedTask.id
    );

    if (!previousTask) return;

    this.pending.add(updatedTask.id);

    this.tasksSubject.next(
      this.getTasks().map(t =>
        t.id === updatedTask.id ? updatedTask : t
      )
    );

    this.http.put<Task>(
      `${this.apiUrl}/${updatedTask.id}`,
      updatedTask
    ).subscribe({
      next: savedTask => {
        this.pending.delete(updatedTask.id);

        this.tasksSubject.next(
          this.getTasks().map(t =>
            t.id === savedTask.id ? savedTask : t
          )
        );
      },
      error: error => {
        this.pending.delete(updatedTask.id);

        this.tasksSubject.next(
          this.getTasks().map(t =>
            t.id === previousTask.id ? previousTask : t
          )
        );

        console.error('Erro ao atualizar tarefa:', error);
        alert('Não foi possível atualizar a tarefa.');
      }
    });
  }

  // Excluir tarefa
  deleteTask(id: number): void {

    if (id < 0 || this.pending.has(id)) return;

    const previousTask = this.getTasks().find(
      t => t.id === id
    );

    if (!previousTask) return;

    const index = this.getTasks().findIndex(
      t => t.id === id
    );

    this.pending.add(id);

    this.tasksSubject.next(
      this.getTasks().filter(t => t.id !== id)
    );

    this.http.delete<void>(
      `${this.apiUrl}/${id}`
    ).subscribe({
      next: () => {
        this.pending.delete(id);
      },
      error: error => {
        this.pending.delete(id);

        const restoredTasks = [...this.getTasks()];
        restoredTasks.splice(index, 0, previousTask);

        this.tasksSubject.next(restoredTasks);

        console.error('Erro ao excluir tarefa:', error);
        alert('Não foi possível excluir a tarefa.');
      }
    });
  }

  // Alternar entre concluída e pendente
  toggleTask(id: number): void {

    const task = this.getTasks().find(
      t => t.id === id
    );

    if (task) {
      this.updateTask({
        ...task,
        completed: !task.completed
      });
    }
  }
}