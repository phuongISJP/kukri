import {NgModule} from '@angular/core';
import {BrandComponent} from './brand.component';
import {AffiliateLinksPanelModule, BaseModule, PipesModule} from '../../shared/modules';
import {SlickCarouselModule} from 'ngx-slick-carousel';
import {FormsModule} from '@angular/forms';

@NgModule( {
    imports: [
        BaseModule,
        SlickCarouselModule,
        PipesModule,
        FormsModule,
        AffiliateLinksPanelModule,
    ],
    declarations: [BrandComponent],
    exports: [BrandComponent]
})

export class BrandModule { }