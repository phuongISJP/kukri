import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

import { CarouselModule } from 'ngx-owl-carousel-o';

import { AccesstradeComponent } from './accesstrade.component';
import { AlertModule, BaseModule } from '../../shared/modules';
import { provideConfig } from '../../shared/constants';
import { FormsModule } from '@angular/forms';
import { SocialLoginModule } from '@abacritt/angularx-social-login';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        CarouselModule,
        NgbModule,
        RouterModule,
        AlertModule,
        SocialLoginModule
    ],
    providers: [
        {
            provide: 'SocialAuthServiceConfig',
            useValue: provideConfig()
        }
    ],
    declarations: [ AccesstradeComponent ],
    exports: [ AccesstradeComponent ]
})

export class AccessTradeModule { }