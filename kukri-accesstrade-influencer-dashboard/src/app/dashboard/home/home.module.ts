import { NgModule } from '@angular/core';
import { HomeComponent } from './home.component';
import {BaseModule, NotificationsModule} from '../../shared/modules';
import { SlickCarouselModule } from 'ngx-slick-carousel';
import { PipesModule } from '../../shared/modules/pipes.module';
import { FormsModule } from '@angular/forms';

@NgModule( {
    imports: [
        BaseModule,
        SlickCarouselModule,
        PipesModule,
        FormsModule,
        NotificationsModule
    ],
    declarations: [HomeComponent],
    exports: [HomeComponent]
})

export class HomeModule { }
