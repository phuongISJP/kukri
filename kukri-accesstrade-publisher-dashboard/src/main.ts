import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import "zone.js/dist/zone";
import 'reflect-metadata';

/**
 *  Import plugins.
 */
import 'jquery/dist/jquery.js';
import 'bootstrap/dist/js/bootstrap.js';
import 'perfect-scrollbar/src/perfect-scrollbar.js';
import { AppModule } from './app/app.module';

// TODO: environment config
// import { enableProdMode } from '@angular/core';
// import { environment } from './environments/environment';
// if (String('<%= ENV %>') === 'prod') { enableProdMode(); }

// Compile and launch the module
platformBrowserDynamic().bootstrapModule(AppModule);
