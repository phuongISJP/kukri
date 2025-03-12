import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { CampaignsSearchMobileDialogComponent } from '../components';
import { SearchCheckboxMobileDialogModule } from './search-checkbox-mobile-dialog.module';
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";

@NgModule({
    declarations: [CampaignsSearchMobileDialogComponent],
    imports: [
        CommonModule,
        TranslateModule.forRoot(),
        MatFormFieldModule,
        NgbDropdownModule,
        MatInputModule,
        ReactiveFormsModule,
        SearchCheckboxMobileDialogModule,
    ],
    exports: [CampaignsSearchMobileDialogComponent]
})
export class CampaignsSearchMobileDialogModule {
}
