
import { Component, Input } from '@angular/core';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-summary',
  standalone: true,
  templateUrl: './task-summary.html',
  styleUrl: './task-summary.scss'
})
export class TaskSummaryComponent {

  @Input() tasks: Task[] = [];

  get total(): number {
    return this.tasks.length;
  }

  get completed(): number {
    return this.tasks.filter(task => task.completed).length;
  }

  get pending(): number {
    return this.total - this.completed;
  }

  get progress(): number {
    return this.total === 0
      ? 0
      : Math.round((this.completed / this.total) * 100);
  }
}
