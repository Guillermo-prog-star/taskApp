import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';  // ← NUEVO

bootstrapApplication(AppComponent, appConfig)  // ← NUEVO
  .catch((err) => console.error(err));

