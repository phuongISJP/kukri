import { AlertModule } from 'src/app/shared/modules';
import { NgModule } from '@angular/core';

import { SignInComponent } from './sign-in.component';
import { CarouselModule } from 'ngx-owl-carousel-o';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { BaseModule } from '../shared/modules';
import { RouterModule } from '@angular/router';
import { CountrySelectorComponent } from './country-selector/country-selector.component';
import { MatDialogModule, MAT_DIALOG_DEFAULT_OPTIONS } from '@angular/material/dialog';
import { SingleSignOnModule } from './single-sign-on/single-sign-on.module';
import { AccessTradeModule } from './accesstrade/accesstrade.module';

@NgModule( {
    imports: [
        BaseModule,
        CarouselModule,
        MatDialogModule,
        NgbModule,
        RouterModule,
        SingleSignOnModule,
        AccessTradeModule,
        AlertModule
    ],
    providers: [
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