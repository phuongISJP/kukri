import { enableProdMode } from '@angular/core';
import { env } from './environments/environment';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';
import { getI18nProvider } from './app/shared/providers/i18n.provider';

if (env.isProduction) {
  enableProdMode();
}

platformBrowserDynamic().bootstrapModule(AppModule, getI18nProvider());