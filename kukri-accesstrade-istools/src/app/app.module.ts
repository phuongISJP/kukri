import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { IstoolsModule } from './istools/istools.module';
import { SignInModule } from './sign-in/sign-in.module';
import { routes } from './app.routes';
import { APP_BASE_HREF, CommonModule } from '@angular/common';

import { TranslateService, TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import {
  ScrollService,
  LocalizationService,
  LocalStorageService,
  AlertsService
} from './shared/services';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppComponent } from './app.component';
import { MatDialogModule } from '@angular/material';
import { ToastrModule } from 'ngx-toastr';
import { HttpCancelService } from './shared/services/common/http-cancel.service';
import {ngxLoadingAnimationTypes, NgxLoadingModule} from "ngx-loading";

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserAnimationsModule,
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    IstoolsModule,
    MatDialogModule,
    RouterModule.forRoot(routes, { useHash: true }),
    NgxLoadingModule.forRoot({
      animationType: ngxLoadingAnimationTypes.threeBounce,
      backdropBackgroundColour: "rgba(0,0,0,0.1)",
      backdropBorderRadius: "4px",
      primaryColour: "#ffffff",
      secondaryColour: "#ffffff",
      tertiaryColour: "#ffffff",
    }),
    SignInModule,
    CommonModule,
    ToastrModule.forRoot({
      timeOut: 1000,
      positionClass: 'toast-top-center',
      preventDuplicates: true,
    }),
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: (http: HttpClient) =>
          new TranslateHttpLoader(http, "/assets/i18n/", ".json"),
        deps: [HttpClient],
      },
    }),
  ],
  providers: [
    {
      provide: APP_BASE_HREF,
      useValue: "/",
    },
    ScrollService,
    TranslateService,
    LocalizationService,
    LocalStorageService,
    HttpCancelService,
    AlertsService
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
