import {NgModule} from '@angular/core';
import {HomeComponent} from './home.component';
import {BaseModule, NotificationsModule, PipesModule} from '../../shared/modules';
import {SlickCarouselModule} from 'ngx-slick-carousel';
import {FormsModule} from '@angular/forms';
import {NgbModule} from "@ng-bootstrap/ng-bootstrap";

@NgModule({
    imports: [
        BaseModule,
        SlickCarouselModule,
        PipesModule,
        FormsModule,
        NotificationsModule,
        NgbModule
    ],
    declarations: [HomeComponent],
    exports: [HomeComponent]
})

export class HomeModule {
}
