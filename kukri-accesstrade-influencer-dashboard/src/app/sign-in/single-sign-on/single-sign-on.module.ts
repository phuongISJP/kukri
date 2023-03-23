import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

import { CarouselModule } from 'ngx-owl-carousel-o';

import { SingleSignOnComponent } from './single-sign-on.component';
import { BaseModule } from '../../shared/modules';

@NgModule( {
    imports: [
        BaseModule,
        CarouselModule,
        NgbModule,
        RouterModule
    ],
    declarations: [ SingleSignOnComponent ],
    exports: [ SingleSignOnComponent ]
})

export class SingleSignOnModule { }