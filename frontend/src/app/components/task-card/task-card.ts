
import {
  Component,
  EventEmitter,
  Input,
  Output
} from '@angular/core';

import { CommonModule } from '@angular/common';

import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task-card.html',
  styleUrl: './task-card.scss'
})
export class TaskCardComponent {

  @Input() task!: Task;

  @Output() edit = new EventEmitter<Task>();

  @Output() delete = new EventEmitter<Task['id']>();

  @Output() toggle = new EventEmitter<Task['id']>();

  get priorityLabel(): string {
    const labels = {
      baixa: 'Baixa',
      media: 'Média',
      alta: 'Alta'
    };

    return labels[this.task.priority];
  }

  get isOverdue(): boolean {
    if (this.task.completed || !this.task.dueDate) {
      return false;
    }

    const hoje = new Date();

    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, '0');
    const dia = String(hoje.getDate()).padStart(2, '0');

    const dataAtual = `${ano}-${mes}-${dia}`;

    return this.task.dueDate < dataAtual;
  }
}
