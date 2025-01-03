import { NgModule } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { BonusMappingComponent } from './bonus-mapping.component';
import { TranslateModule } from '@ngx-translate/core';
import { PaginationModule, BaseModule, AtPaginationModule } from '../../../../shared';
import { CommonModule } from '@angular/common';

@NgModule( {
    imports: [
        BaseModule,
        TranslateModule,
        PaginationModule,
        CommonModule,
        MatButtonModule,
        AtPaginationModule
    ],
    declarations: [BonusMappingComponent],
    exports: [BonusMappingComponent],
} )
export class BonusMappingModule {
}
