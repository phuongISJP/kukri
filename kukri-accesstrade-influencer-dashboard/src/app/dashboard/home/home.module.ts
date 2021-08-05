import { NgModule } from '@angular/core';
import { HomeComponent } from './home.component';
import { BaseModule } from '../../shared/modules';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { PipesModule } from '../../shared/modules/pipes.module';
import { FormsModule } from '@angular/forms';

@NgModule( {
    imports: [
        BaseModule,
        SlickCarouselModule,
        PipesModule,
        FormsModule
    ],
    declarations: [HomeComponent],
    exports: [HomeComponent]
})

export class HomeModule { }