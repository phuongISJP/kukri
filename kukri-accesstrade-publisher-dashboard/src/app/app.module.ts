import { ErrorHandler, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { APP_BASE_HREF } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { AppComponent } from './app.component';
import { routes } from './app.routes';
import { TranslateLoader, TranslateModule, TranslateService } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { NgxLoadingModule } from 'ngx-loading';
import { ToastrModule } from 'ngx-toastr';
import { SignInModule } from './sign-in/sign-in.module';
import { SignUpModule } from './sign-up/sign-up.module';
import { DashboardModule } from './dashboard/dashboard.module';
import {
    AlertsService,
    CustomErrorHandler,
    ErrorLogService,
    LocalizationService,
    LocalStorageService,
    NotificationComponent,
    NotificationDetailsModalComponent,
    ScrollService
} from './shared';
import { AccountActivationModule } from './account-activation/account-activation.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatDialogModule } from '@angular/material';
import {
    BrandBiddingKeywordsModule
} from './brand-bidding-keywords/brand-bidding-keywords.module';
import { EffectsModule } from '@ngrx/effects';
import { appReducer } from './store/app.reducer';
import { StoreModule } from './store/store.module';
import { StoreModule as NgRxStoreModule } from '@ngrx/store';

@NgModule({
    imports: [
        HttpClientModule,
        BrowserModule,
        RouterModule.forRoot(routes, { useHash: true, scrollPositionRestoration: 'enabled' }),
        SignInModule,
        SignUpModule,
        DashboardModule,
        AccountActivationModule,
        BrandBiddingKeywordsModule,
        TranslateModule.forRoot({
            loader: {
                provide: TranslateLoader,
                useFactory: (http: HttpClient) => new TranslateHttpLoader(http, '/assets/i18n/', '.json'),
                deps: [HttpClient]
            }
        }),
        BrowserAnimationsModule,
        MatDialogModule,
        NgxLoadingModule.forRoot({
            backdropBackgroundColour: 'rgba(255,255,255,0.5)',
            primaryColour: '#EF6507',
            secondaryColour: '#EF6507',
            tertiaryColour: '#EF6507',
            fullScreenBackdrop: false,
        }),
        ToastrModule.forRoot({
            timeOut: 3000,
            enableHtml: true,
            positionClass: 'toast-bottom-left',
            preventDuplicates: true,
        }),
        NgRxStoreModule.forRoot(appReducer),
        EffectsModule.forRoot( []),
        StoreModule,
    ],
    declarations: [
        AppComponent
    ],
    entryComponents: [NotificationComponent, NotificationDetailsModalComponent],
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
        ScrollService,
        TranslateService,
        AlertsService,
        LocalizationService,
        LocalStorageService],
    bootstrap: [AppComponent]
})
export class AppModule { }
