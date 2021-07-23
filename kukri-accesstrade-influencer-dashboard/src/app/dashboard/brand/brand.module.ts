import { NgModule } from '@angular/core';
import { BrandComponent } from './brand.component';
import { BaseModule } from '../../shared/modules';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { PipesModule } from '../../shared/modules/pipes.module';

@NgModule( {
    imports: [
        BaseModule,
        SlickCarouselModule,
        PipesModule
    ],
    declarations: [BrandComponent],
    exports: [BrandComponent]
})

export class BrandModule { }