import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { timeout } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class HealthService {

  private readonly http = inject(HttpClient);

  readonly status = signal<
    'idle' | 'starting' | 'ready' | 'unavailable'
  >('idle');

  warmUp(): void {

    if (this.status() === 'starting') {
      return;
    }

    this.status.set('starting');

    this.http.get<{ status: string }>(
      `${environment.apiUrl}/health`
    ).pipe(
      timeout(180000)
    ).subscribe({

      next: (response) => {
        this.status.set(
          response.status === 'UP' ? 'ready' : 'unavailable'
        );
      },

      error: () => {
        this.status.set('unavailable');
      }

    });

  }

}