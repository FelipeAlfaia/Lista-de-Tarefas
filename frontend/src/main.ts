import { bootstrapApplication, createApplication } from '@angular/platform-browser';
import { createCustomElement } from '@angular/elements';

import { TaskCardComponent } from './app/components/task-card/task-card';
import { App } from './app/app';
import { appConfig } from './app/app.config';

createApplication({
  providers: []
}).then(appRef => {

  const element = createCustomElement(
    TaskCardComponent,
    {
      injector: appRef.injector
    }
  );

  if (!customElements.get('task-card')) {
    customElements.define('task-card', element);
  }

});

bootstrapApplication(App, appConfig)
  .catch(err => console.error(err));