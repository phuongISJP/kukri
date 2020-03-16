import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { APP_BASE_HREF } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClientModule, HttpClient } from '@angular/common/http';
import { LoaderComponent } from './shared/components';
import { routes } from './app.routes';
import {
    TranslateLoader,
    TranslateModule,
    TranslateService
} from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { ProductModule } from './product/product.module';

import { AppComponent } from './app.component';

@NgModule( {
    declarations: [
        AppComponent, LoaderComponent
    ],
    imports: [
        HttpClientModule,
        BrowserModule,
        BrowserAnimationsModule,
        ProductModule,
        RouterModule.forRoot( routes, { useHash: true }),
        TranslateModule.forRoot( {
            loader: {
                provide: TranslateLoader,
                useFactory: ( http: HttpClient ) => new TranslateHttpLoader( http, '/assets/i18n/', '.json' ),
                deps: [HttpClient]
            }
        }),
    ],
    providers: [
        {
            provide: APP_BASE_HREF,
            useValue: '/'
        },
    ],
    bootstrap: [AppComponent]
})
export class AppModule { }
