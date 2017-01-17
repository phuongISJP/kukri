import { enableProdMode } from '@angular/core';
import { env } from './environments/environment';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

if ( env.isProduction ) {
    enableProdMode();
}

platformBrowserDynamic().bootstrapModule( AppModule );