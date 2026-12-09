import { Component, signal, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { Task } from '../../models/task.model';

import { TaskService } from '../../services/task.service';
import { AuthService } from '../../services/auth.service';

import {
  TaskFilter,
  TaskFiltersComponent
} from '../task-filters/task-filters';

import { TaskSummaryComponent } from '../task-summary/task-summary';
import { TaskFormComponent } from '../task-form/task-form';
import { TaskCardComponent } from '../task-card/task-card';

@Component({
  selector: 'app-tarefas',

  standalone: true,

  imports: [
    RouterLink,
    TaskSummaryComponent,
    TaskFiltersComponent,
    TaskFormComponent,
    TaskCardComponent
  ],

  providers: [TaskService],

  templateUrl: './tarefas.html',

  styleUrl: './tarefas.scss'
})
export class Tarefas {

  private taskService = inject(TaskService);
  private authService = inject(AuthService);
  private router = inject(Router);

  readonly carregando = this.taskService.loading;

  usuario = this.authService.getUsuario();
  get iniciaisUsuario(): string {
    const nome = this.usuario?.nome?.trim();

    if (!nome) {
      return 'U';
    }

    const partes = nome.split(/\s+/);

    if (partes.length === 1) {
      return partes[0].slice(0, 2).toUpperCase();
    }

    return (
      partes[0].charAt(0) +
      partes[partes.length - 1].charAt(0)
    ).toUpperCase();
  }  

  tasks = signal<Task[]>([]);

  filteredTasks = signal<Task[]>([]);

  showForm = false;

  editingTask: Task | null = null;

  filters: TaskFilter = {
    status: 'todas',
    category: 'todas',
    priority: 'todas',
    sort: 'recentes'
  };

  constructor() {

    this.taskService.tasks$
      .pipe(takeUntilDestroyed())
      .subscribe(tasks => {

        this.tasks.set(tasks);

        this.applyFilters();

      });

  }

  logout(): void {

    this.authService.logout();

    this.tasks.set([]);
    this.filteredTasks.set([]);

    this.closeForm();

    this.router.navigate(['/login'], {
      replaceUrl: true
    });

  }

  openNewTask(): void {

    if (this.carregando()) {
      return;
    }

    this.editingTask = null;

    this.showForm = true;

  }

  openEditTask(task: Task): void {

    if (this.carregando() || task.id < 0) {
      return;
    }

    this.editingTask = task;

    this.showForm = true;

  }

  closeForm(): void {

    this.showForm = false;

    this.editingTask = null;

  }

  saveTask(data: Omit<Task, 'id'>): void {

    if (this.carregando()) {
      return;
    }

    if (this.editingTask) {

      this.taskService.updateTask({
        ...this.editingTask,
        ...data
      });

    } else {

      this.taskService.addTask(data);

    }

    this.closeForm();

  }

  deleteTask(id: number): void {

    if (this.carregando() || id < 0) {
      return;
    }

    this.taskService.deleteTask(id);

  }

  toggleTask(id: number): void {

    if (this.carregando() || id < 0) {
      return;
    }

    this.taskService.toggleTask(id);

  }

  updateFilters(filters: TaskFilter): void {

    this.filters = filters;

    this.applyFilters();

  }

  applyFilters(): void {

    let result = [...this.tasks()];

    if (this.filters.status === 'pendentes') {

      result = result.filter(
        task => !task.completed
      );

    }

    if (this.filters.status === 'concluidas') {

      result = result.filter(
        task => task.completed
      );

    }

    if (this.filters.category !== 'todas') {

      result = result.filter(
        task => task.category === this.filters.category
      );

    }

    if (this.filters.priority !== 'todas') {

      result = result.filter(
        task => task.priority === this.filters.priority
      );

    }

    if (this.filters.sort === 'recentes') {

      result.sort((a, b) => {

        if (a.id < 0 && b.id < 0) {
          return a.id - b.id;
        }

        if (a.id < 0) {
          return -1;
        }

        if (b.id < 0) {
          return 1;
        }

        return b.id - a.id;

      });

    }

    if (this.filters.sort === 'prazo') {

      result.sort(
        (a, b) =>
          new Date(a.dueDate).getTime() -
          new Date(b.dueDate).getTime()
      );

    }

    if (this.filters.sort === 'prioridade') {

      const priorityOrder = {
        alta: 1,
        media: 2,
        baixa: 3
      };

      result.sort(
        (a, b) =>
          priorityOrder[a.priority] -
          priorityOrder[b.priority]
      );

    }

    this.filteredTasks.set(result);

  }

}