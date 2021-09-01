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
import { UserRedirectionModule } from './user-redirection/user-redirection.module';
import {
    CustomErrorHandler,
    ErrorLogService,
    LocalizationService,
    LocalStorageService,
    ApiService,
    AuthService,
    GuardService,
    JwtService,
    MomentService,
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
    CreativeService
} from './shared/services';
import { SignInModule } from './sign-in/sign-in.module';
import { PagenotfoundComponent } from './pagenotfound/pagenotfound.component';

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
        BrowserAnimationsModule
    ],
    declarations: [
        AppComponent, LoaderComponent, PagenotfoundComponent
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
        CreativeService
    ],
    bootstrap: [AppComponent]
})
export class AppModule { }