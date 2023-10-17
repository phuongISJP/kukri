import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

import { CarouselModule } from 'ngx-owl-carousel-o';

import { AccesstradeComponent } from './accesstrade.component';
import { AlertModule, BaseModule } from '../../shared/modules';
import { FormsModule } from '@angular/forms';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        CarouselModule,
        NgbModule,
        RouterModule,
        AlertModule
    ],
    declarations: [ AccesstradeComponent ],
    exports: [ AccesstradeComponent ]
})

export class AccessTradeModule { }