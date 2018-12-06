import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpModule, Http } from '@angular/http';
import { RouterModule } from '@angular/router';
import { IstoolsModule } from './istools/istools.module';
import { SignInModule } from './sign-in/sign-in.module';
import { routes } from './app.routes';
import { APP_BASE_HREF } from '@angular/common';

import { TranslateService, TranslateModule, TranslateLoader, TranslateStaticLoader } from 'ng2-translate';
import { ScrollService, CustomErrorHandlerService, LocalizationService, LocalStorageService } from './shared/services';

import { AppComponent } from './app.component';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpModule,
    RouterModule.forRoot(routes, { useHash: true }),
    TranslateModule.forRoot({
        provide: TranslateLoader,
        useFactory: (http: Http) => new TranslateStaticLoader(http, '/assets/i18n', '.json'),
        deps: [Http]
    }),
    IstoolsModule,
    SignInModule
  ],
  providers: [{
      provide: APP_BASE_HREF,
      useValue: '/'
  },
  ScrollService,
  TranslateService,
  LocalizationService,
  LocalStorageService],
  bootstrap: [AppComponent]
})
export class AppModule { }
