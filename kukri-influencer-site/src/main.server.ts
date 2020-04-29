import { enableProdMode } from '@angular/core';

import { env } from './environments/environment';

enableProdMode();

export { AppServerModule } from './app/app.server.module';
export { ngExpressEngine } from "@nguniversal/express-engine";
export { provideModuleMap } from "@nguniversal/module-map-ngfactory-loader";