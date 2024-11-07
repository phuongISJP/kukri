import { NgModule } from '@angular/core';
import {
    BaseModule,
    DirectivesModule,
    ItemTagsModule,
    QuickDateRangeSelectorModule,
    RadioButtonSelectorModule,
    SearchCheckboxModule,
} from '../../../../../../shared/modules';
import { FormsModule } from '@angular/forms';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { MatFormFieldModule, MatInputModule } from '@angular/material';
import {
    UpsizedRewardSearchMobileDialogModule
} from '../upsized-reward-search-mobile-dialog/upsized-reward-search-mobile-dialog.module';
import { UpsizedRewardSearchComponent } from './upsized-reward-search.component';
import { MatRadioModule } from '@angular/material/radio';

@NgModule({
    declarations: [UpsizedRewardSearchComponent],
    imports: [
        BaseModule,
        DirectivesModule,
        FormsModule,
        ItemTagsModule,
        NgbDropdownModule,
        MatInputModule,
        MatFormFieldModule,
        SearchCheckboxModule,
        UpsizedRewardSearchMobileDialogModule,
        MatRadioModule,
        RadioButtonSelectorModule,
        QuickDateRangeSelectorModule
    ],
    exports: [UpsizedRewardSearchComponent],
})

export class UpsizedRewardSearchModule {}
