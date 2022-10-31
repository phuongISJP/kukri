import {NgModule} from '@angular/core';
import {BonusMappingModalComponent} from '../components';
import {MatDialogModule} from '@angular/material/dialog';
import {CommonModule} from '@angular/common';
import {MatFormFieldModule} from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import {TranslateModule} from '@ngx-translate/core';
import {MatButtonModule} from '@angular/material/button';
import {MatCheckboxModule} from '@angular/material/checkbox';
import {MatIconModule} from '@angular/material/icon';
import {MatChipsModule} from '@angular/material/chips';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {MatDividerModule} from '@angular/material/divider';
import {PaginationModule} from './pagination.module';

@NgModule({
    imports: [
        MatDialogModule,
        CommonModule,
        MatFormFieldModule,
        MatSelectModule,
        MatInputModule,
        TranslateModule,
        MatButtonModule,
        MatCheckboxModule,
        MatIconModule,
        MatChipsModule,
        FormsModule,
        ReactiveFormsModule,
        MatDividerModule,
        PaginationModule
    ],
    declarations: [BonusMappingModalComponent],
    entryComponents: [BonusMappingModalComponent],
    exports: [BonusMappingModalComponent]
})

export class ModalsModule {

}