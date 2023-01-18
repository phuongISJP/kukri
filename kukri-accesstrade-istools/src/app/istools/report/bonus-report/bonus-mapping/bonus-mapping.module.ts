import { NgModule } from '@angular/core';
import { MatButtonModule } from "@angular/material/button";
import { BonusMappingComponent } from './bonus-mapping.component';
import { TranslateModule } from '@ngx-translate/core';
import { PaginationModule } from '../../../../shared';
import { CommonModule } from '@angular/common';

@NgModule( {
    imports: [
        TranslateModule,
        PaginationModule,
        CommonModule,
        MatButtonModule
    ],
    declarations: [BonusMappingComponent],
    exports: [BonusMappingComponent],
} )
export class BonusMappingModule {
}