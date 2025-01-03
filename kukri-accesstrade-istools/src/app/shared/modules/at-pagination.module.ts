import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { NgbPaginationModule } from '@ng-bootstrap/ng-bootstrap';
import { NgSelectModule } from '@ng-select/ng-select';
import { FormsModule } from '@angular/forms';
import { AtPaginationComponent } from '../components';

@NgModule( {
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        NgbPaginationModule,
        NgSelectModule,
        FormsModule
    ],
    declarations: [AtPaginationComponent],
    exports: [AtPaginationComponent],
} )

export class AtPaginationModule {
}
