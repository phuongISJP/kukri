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
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppComponent } from './app.component';
import { MatDialogModule } from '@angular/material';

@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    BrowserAnimationsModule,
    BrowserModule,
    FormsModule,
    HttpClientModule,
    IstoolsModule,
    MatDialogModule,
    RouterModule.forRoot(routes, { useHash: true }),
    SignInModule,
    TranslateModule.forRoot({
        loader: {
            provide: TranslateLoader,
            useFactory: (http: HttpClient) => new TranslateHttpLoader(http, '/assets/i18n/', '.json'),
            deps: [HttpClient]
        }
    }),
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
