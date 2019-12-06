import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { IstoolsModule } from './istools/istools.module';
import { SignInModule } from './sign-in/sign-in.module';
import { routes } from './app.routes';
import { APP_BASE_HREF } from '@angular/common';

import { TranslateService, TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { ScrollService, LocalizationService, LocalStorageService } from './shared/services';

import { AppComponent } from './app.component';

@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    RouterModule.forRoot(routes, { useHash: true }),
    TranslateModule.forRoot({
        loader: {
            provide: TranslateLoader,
            useFactory: (http: HttpClient) => new TranslateHttpLoader(http, '/assets/i18n/', '.json'),
            deps: [HttpClient]
        }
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
