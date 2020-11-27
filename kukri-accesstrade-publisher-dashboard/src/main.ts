import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { env } from './environments/environment';

if (env.isProduction) {
  enableProdMode();
}

document.documentElement.innerHTML = document.documentElement.innerHTML.replace(
        /<%= googleTagManagerId %>/g, env.googleTagManagerId);

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
