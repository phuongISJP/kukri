import { enableProdMode } from '@angular/core';
import { ENV } from './environments/environment';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

if ( ENV.IS_PRODUCTION ) {
    enableProdMode();
}

platformBrowserDynamic().bootstrapModule( AppModule );