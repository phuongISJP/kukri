import { NgModule } from '@angular/core';
import { HomeComponent } from './home.component';
import { BaseModule } from '../../shared/modules';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { PipesModule } from '../../shared/modules/pipes.module';

@NgModule( {
    imports: [
        BaseModule,
        SlickCarouselModule,
        PipesModule
    ],
    declarations: [HomeComponent],
    exports: [HomeComponent]
})

export class HomeModule { }