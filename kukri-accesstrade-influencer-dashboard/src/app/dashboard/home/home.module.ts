import { NgModule } from '@angular/core';
import { HomeComponent } from './home.component';
import { BaseModule } from '../../shared/modules';
import { SlickCarouselModule } from 'ngx-slick-carousel';

@NgModule( {
    imports: [
        BaseModule,
        SlickCarouselModule
    ],
    declarations: [HomeComponent],
    exports: [HomeComponent]
})

export class HomeModule { }