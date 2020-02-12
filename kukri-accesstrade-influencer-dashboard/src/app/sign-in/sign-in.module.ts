import { NgModule } from '@angular/core';

import { SignInComponent } from './sign-in.component';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { BaseModule } from '../shared/modules';
import { AuthServiceConfig, SocialLoginModule, } from 'angularx-social-login';
import { RouterModule } from '@angular/router';
import { provideConfig } from '../shared/constants/';
import { CountryService } from '../shared/services';

@NgModule( {
    imports: [
        BaseModule,
        CarouselModule,
        NgbModule,
        RouterModule,
        SocialLoginModule
    ],
    providers: [
        {
            provide: AuthServiceConfig,
            useFactory: provideConfig
        },
        CountryService
    ],
    declarations: [SignInComponent],
    exports: [SignInComponent]
})

export class SignInModule { }