import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

import { CheckboxService } from '../services';
import { SearchRadioMobileDialogComponent } from '../components';
import { ItemTagsModule } from './item-tags.module';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { MatRadioModule } from "@angular/material/radio";

@NgModule({
    imports: [
        CommonModule,
        FormsModule,
        TranslateModule.forRoot(),
        MatFormFieldModule,
        MatInputModule,
        ReactiveFormsModule,
        ItemTagsModule,
        MatRadioModule,
    ],
    providers: [CheckboxService],
    declarations: [SearchRadioMobileDialogComponent],
    exports: [SearchRadioMobileDialogComponent]
})

export class SearchRadioMobileDialogModule {
}
