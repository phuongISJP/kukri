import { NgModule, ErrorHandler } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { APP_BASE_HREF } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { AppComponent } from './app.component';
import { LoaderComponent } from './shared/components';
import { routes } from './app.routes';
import {
    TranslateLoader,
    TranslateModule,
    TranslateService
} from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { DashboardModule } from './dashboard/dashboard.module';
import {
    CustomErrorHandler,
    ErrorLogService,
    LocalizationService,
    LocalStorageService,
} from './shared/services';
import {WINDOW_PROVIDERS} from './shared/services/common/window.service';
import {SESSION_STORAGE_PROVIDERS} from './shared/services/common/session-storage.service';
import { SignInModule } from './sign-in/sign-in.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@NgModule( {
    imports: [
        HttpClientModule,
        BrowserModule,
        BrowserAnimationsModule,
        RouterModule.forRoot(routes, { useHash: true }),
        DashboardModule,
        SignInModule,
        TranslateModule.forRoot( {
            loader: {
                provide: TranslateLoader,
                useFactory: ( http: HttpClient ) => new TranslateHttpLoader( http, '/assets/i18n/', '.json' ),
                deps: [HttpClient]
            }
        }),
        BrowserAnimationsModule
    ],
    declarations: [
        AppComponent, LoaderComponent
    ],
    exports: [AppComponent],
    providers: [
        {
            provide: APP_BASE_HREF,
            useValue: '/'
        },
        {
            provide: ErrorHandler,
            useClass: CustomErrorHandler
        },
        ErrorLogService,
        TranslateService,
        LocalizationService,
        LocalStorageService,
        WINDOW_PROVIDERS,
        SESSION_STORAGE_PROVIDERS
    ],
    bootstrap: [AppComponent]
})
export class AppModule { }