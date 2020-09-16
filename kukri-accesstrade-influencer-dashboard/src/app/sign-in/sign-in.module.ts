import { NgModule } from '@angular/core';

import { SignInComponent } from './sign-in.component';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { BaseModule } from '../shared/modules';
import { AuthServiceConfig, SocialLoginModule, } from 'angularx-social-login';
import { RouterModule } from '@angular/router';
import { provideConfig } from '../shared/constants/';
import { CountrySelectorComponent } from './country-selector/country-selector.component';
import {MatDialogModule, MAT_DIALOG_DEFAULT_OPTIONS} from '@angular/material/dialog';

@NgModule( {
    imports: [
        BaseModule,
        CarouselModule,
        NgbModule,
        RouterModule,
        SocialLoginModule,
        MatDialogModule
    ],
    providers: [
        {
            provide: AuthServiceConfig,
            useFactory: provideConfig
        },
        {
            provide: MAT_DIALOG_DEFAULT_OPTIONS,
            useValue: { hasBackdrop: false }
        }
    ],
    declarations: [SignInComponent, CountrySelectorComponent],
    entryComponents: [
        CountrySelectorComponent
    ],
    exports: [SignInComponent]
})

export class SignInModule { }