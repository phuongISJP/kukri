import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { APP_BASE_HREF } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpModule } from "@angular/http";
import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { TranslateService, TranslateModule } from 'ng2-translate';

import { SignInModule } from './sign-in/sign-in.module';
import { SignUpModule } from './sign-up/sign-up.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { ScrollService } from './shared/services';
import {LanguageSwitchService} from "./shared/services/switch-lang/language-switch.service";

@NgModule({
    imports: [
        HttpModule,
        BrowserModule,
        RouterModule.forRoot(routes, { useHash: true }),
        SignInModule,
        SignUpModule,
        DashboardModule,
        TranslateModule.forRoot()
    ],
    declarations: [
        AppComponent
    ],
    exports: [AppComponent],
    providers: [{
        provide: APP_BASE_HREF,
        useValue: '/'
    },
    ScrollService,
    TranslateService,
        LanguageSwitchService
    ],
    bootstrap: [AppComponent]
})
export class AppModule { }
