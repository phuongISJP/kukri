import { NgModule } from '@angular/core';
import { BaseModule, PipesModule } from '../../shared/modules';
import { NotificationService } from '../../shared/services';
import { TopComponent } from './top.component';


@NgModule( {
    imports: [
        BaseModule,
        PipesModule
    ],
    providers: [NotificationService],
    declarations: [TopComponent],
    exports: [TopComponent]
})

export class NewTopModule { }