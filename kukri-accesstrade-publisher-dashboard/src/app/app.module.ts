import { NgModule, ErrorHandler } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { APP_BASE_HREF } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpModule, Http } from "@angular/http";
import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { TranslateService, TranslateModule, TranslateLoader, TranslateStaticLoader } from 'ng2-translate';

import { SignInModule } from './sign-in/sign-in.module';
import { SignUpModule } from './sign-up/sign-up.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { AccountActivationModule } from './account-activation/account-activation.module';
import { ScrollService, CustomErrorHandler, LocalizationService, LocalStorageService } from './shared/services';

@NgModule({
    imports: [
        HttpModule,
        BrowserModule,
        RouterModule.forRoot(routes, { useHash: true }),
        SignInModule,
        SignUpModule,
        DashboardModule,
        AccountActivationModule,
        TranslateModule.forRoot({
            provide: TranslateLoader,
            useFactory: (http: Http) => new TranslateStaticLoader(http, '/assets/i18n', '.json'),
            deps: [Http]
        })
    ],
    declarations: [
        AppComponent
    ],
    exports: [AppComponent],
    providers: [{
        provide: APP_BASE_HREF,
        useValue: '/'
    },
    {   provide: ErrorHandler,
        useClass: CustomErrorHandler
    },
    ScrollService,
    TranslateService,
    LocalizationService,
    LocalStorageService],
    bootstrap: [AppComponent]
})
export class AppModule { }
