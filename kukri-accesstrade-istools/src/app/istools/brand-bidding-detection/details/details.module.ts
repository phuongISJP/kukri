import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DetailsComponent } from './details.component';
import { BaseModule, WorldCityDetailsService } from '../../../shared';
import { FormsModule } from '@angular/forms';

@NgModule( {
    declarations: [DetailsComponent],
    exports: [DetailsComponent],
    imports: [
        CommonModule,
        BaseModule,
        FormsModule
    ],
    providers: [WorldCityDetailsService]
} )
export class DetailsModule {
}
