import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LoaderModule, PipesModule } from '../../shared/modules';
import { NotificationService } from '../../shared/services';
import { TopComponent } from './top.component';


@NgModule( {
    imports: [
        CommonModule,
        RouterModule,
        LoaderModule,
        PipesModule
    ],
    providers: [NotificationService],
    declarations: [TopComponent],
    exports: [TopComponent]
})

export class TopModule { }