import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

import { AuthServiceConfig, SocialLoginModule, } from 'angularx-social-login';
import { CarouselModule } from 'ngx-owl-carousel-o';

import { SingleSignOnComponent } from './single-sign-on.component';
import { BaseModule } from '../../shared/modules';
import { provideConfig } from '../../shared/constants/';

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
        }
    ],
    declarations: [ SingleSignOnComponent ],
    exports: [ SingleSignOnComponent ]
})

export class SingleSignOnModule { }