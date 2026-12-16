import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app_init/app.config';
import {Layout} from './modules/_shared_/views/layout/layout';

bootstrapApplication(Layout, appConfig)
  .catch((err) => console.error(err));
