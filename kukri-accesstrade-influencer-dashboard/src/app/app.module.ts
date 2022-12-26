import { ErrorHandler, NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { APP_BASE_HREF } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { AppComponent } from './app.component';
import { LoaderComponent } from './shared/components';
import { routes } from './app.routes';
import { TranslateLoader, TranslateModule, TranslateService } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { DashboardModule } from './dashboard/dashboard.module';
import { UserRedirectionModule } from './user-redirection/user-redirection.module';
import {
    ApiService,
    AuthService,
    BankAccountService,
    CacheService,
    CampaignService,
    CountryService,
    CreativeService,
    CryptoService,
    CustomErrorHandler,
    ErrorLogService,
    GuardService,
    FileService,
    JwtService,
    LocalizationService,
    LocalStorageService,
    MomentService,
    NumberService,
    ProductService,
    PublisherAccountService,
    ReportService,
    ShorterUrlService,
    SiteService,
    StringService,
    CategoryService
} from './shared/services';
import { SignInModule } from './sign-in/sign-in.module';
import { NotificationComponent } from './shared/components/notifications/notifications.component';
import { MatDialogModule } from '@angular/material/dialog';

@NgModule( {
    imports: [
        HttpClientModule,
        BrowserModule,
        BrowserAnimationsModule,
        RouterModule.forRoot(routes,{ useHash:true}),
        DashboardModule,
        SignInModule,
        UserRedirectionModule,
        TranslateModule.forRoot( {
            loader: {
                provide: TranslateLoader,
                useFactory: ( http: HttpClient ) => new TranslateHttpLoader( http, '/assets/i18n/', '.json' ),
                deps: [HttpClient]
            }
        }),
        BrowserAnimationsModule,
        MatDialogModule
    ],
    declarations: [
        AppComponent, LoaderComponent, NotificationComponent
    ],
    entryComponents: [NotificationComponent],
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
        GuardService,
        ApiService,
        MomentService,
        JwtService,
        AuthService,
        NumberService,
        StringService,
        CountryService,
        BankAccountService,
        PublisherAccountService,
        ProductService,
        CampaignService,
        ReportService,
        SiteService,
        CryptoService,
        ShorterUrlService,
        CreativeService,
        FileService,
        CacheService,
        CategoryService
    ],
    bootstrap: [AppComponent]
})
export class AppModule { }