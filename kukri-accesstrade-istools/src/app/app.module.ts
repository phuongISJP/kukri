import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';
import { IstoolsModule } from './istools/istools.module';
import { SignInModule } from './sign-in/sign-in.module';
import { routes } from './app.routes';
import { APP_BASE_HREF, CommonModule } from '@angular/common';
import { TranslateLoader, TranslateModule, TranslateService } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import {
    AlertsService,
    LocalizationService,
    LocalStorageService,
    ScrollService
} from './shared';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppComponent } from './app.component';
import { MatDialogModule } from '@angular/material';
import { ToastrModule } from 'ngx-toastr';
import { HttpCancelService } from './shared/services/common/http-cancel.service';
import { NgxLoadingModule } from "ngx-loading";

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
    NgxLoadingModule.forRoot({
      backdropBackgroundColour: 'rgba(255,255,255,0.5)',
      primaryColour: '#EF6507',
      secondaryColour: '#EF6507',
      tertiaryColour: '#EF6507',
      fullScreenBackdrop: false,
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
