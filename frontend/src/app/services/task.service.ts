
import {
  Injectable,
  inject,
  DestroyRef,
  signal
} from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BehaviorSubject } from 'rxjs';

import { Task } from '../models/task.model';
import { environment } from '../../environments/environment';

@Injectable()
export class TaskService {

  private http = inject(HttpClient);
  private destroyRef = inject(DestroyRef);

  private readonly apiUrl = `${environment.apiUrl}/tarefas`;

  private tasksSubject = new BehaviorSubject<Task[]>([]);

  tasks$ = this.tasksSubject.asObservable();

  private pending = new Set<number>();

  private temporaryId = -1;

  private carregando = signal(true);

  readonly loading = this.carregando.asReadonly();

  constructor() {

    this.loadTasks();

  }

  private loadTasks(): void {

    this.carregando.set(true);

    this.http.get<Task[]>(this.apiUrl)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({

        next: tasks => {

          this.tasksSubject.next(tasks);
          this.carregando.set(false);

        },

        error: error => {

          this.carregando.set(false);

          console.error('Erro ao carregar tarefas:', error);

          if (error.status !== 401) {
            alert('Não foi possível carregar suas tarefas.');
          }

        }

      });

  }

  getTasks(): Task[] {

    return this.tasksSubject.value;

  }

  addTask(task: Omit<Task, 'id'>): void {

    if (this.carregando()) {
      return;
    }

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

    this.http.post<Task>(this.apiUrl, newTask)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({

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

          if (error.status !== 401) {
            alert('Não foi possível adicionar a tarefa.');
          }

        }

      });

  }

  updateTask(updatedTask: Task): void {

    if (
      this.carregando() ||
      updatedTask.id < 0 ||
      this.pending.has(updatedTask.id)
    ) {
      return;
    }

    const previousTask = this.getTasks().find(
      t => t.id === updatedTask.id
    );

    if (!previousTask) {
      return;
    }

    this.pending.add(updatedTask.id);

    this.tasksSubject.next(
      this.getTasks().map(t =>
        t.id === updatedTask.id ? updatedTask : t
      )
    );

    this.http.put<Task>(
      `${this.apiUrl}/${updatedTask.id}`,
      updatedTask
    )
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({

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

          if (error.status !== 401) {
            alert('Não foi possível atualizar a tarefa.');
          }

        }

      });

  }

  deleteTask(id: number): void {

    if (
      this.carregando() ||
      id < 0 ||
      this.pending.has(id)
    ) {
      return;
    }

    const previousTask = this.getTasks().find(
      t => t.id === id
    );

    if (!previousTask) {
      return;
    }

    const index = this.getTasks().findIndex(
      t => t.id === id
    );

    this.pending.add(id);

    this.tasksSubject.next(
      this.getTasks().filter(t => t.id !== id)
    );

    this.http.delete<void>(`${this.apiUrl}/${id}`)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({

        next: () => {

          this.pending.delete(id);

        },

        error: error => {

          this.pending.delete(id);

          const restoredTasks = [...this.getTasks()];

          restoredTasks.splice(index, 0, previousTask);

          this.tasksSubject.next(restoredTasks);

          console.error('Erro ao excluir tarefa:', error);

          if (error.status !== 401) {
            alert('Não foi possível excluir a tarefa.');
          }

        }

      });

  }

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
