import { FilterModule } from './../../shared/modules/filter.module';
import { NgModule } from '@angular/core';
import { BrandComponent } from './brand.component';
import { BaseModule } from '../../shared/modules';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { PipesModule } from '../../shared/modules/pipes.module';
import { FormsModule } from '@angular/forms';

@NgModule( {
    imports: [
        BaseModule,
        SlickCarouselModule,
        PipesModule,
        FilterModule,
        FormsModule
    ],
    declarations: [BrandComponent],
    exports: [BrandComponent]
})

export class BrandModule { }