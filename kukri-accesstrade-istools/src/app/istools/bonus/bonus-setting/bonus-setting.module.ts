import { NgModule } from '@angular/core';
import { BonusSettingComponent } from './bonus-setting.component';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import {
    DateRangePickerModule,
    LoaderModule,
    MultilineNumberValidatorDirective,
    MultilineNumberValidatorModule,
    MultiSelectorModule,
    PaginationGroupModule,
    PaginationModule,
    PipesModule,
} from '../../../shared';
import { MatRadioModule } from '@angular/material/radio';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import {
    CreateBonusSettingComponent
} from './create-bonus-setting/create-bonus-setting.component';
import { BonusDetailsComponent } from './bonus-details/bonus-details.component';
import {
    AddBonusSettingDetailsComponent
} from './add-bonus-setting-details/add-bonus-setting-details.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { AmountSettingComponent } from './amount-setting/amount-setting.component';
import { MatSelectModule } from '@angular/material/select';
import { MatListModule } from '@angular/material/list';
import { AlertModule } from '../../../shared/modules/alert.module';
import { RouterModule } from '@angular/router';
import { SiteIdsComponent } from './site-ids/site-ids.component';

@NgModule({
    imports: [
        TranslateModule,
        ReactiveFormsModule,
        FormsModule,
        MatInputModule,
        DateRangePickerModule,
        MultilineNumberValidatorModule,
        MatRadioModule,
        CommonModule,
        MultiSelectorModule,
        MatButtonModule,
        MatCheckboxModule,
        PaginationModule,
        MatDialogModule,
        MatIconModule,
        LoaderModule,
        MatSelectModule,
        MatListModule,
        AlertModule,
        RouterModule,
        PipesModule,
        PaginationGroupModule,
    ],
    providers: [MultilineNumberValidatorDirective],
    entryComponents: [BonusDetailsComponent, AddBonusSettingDetailsComponent, CreateBonusSettingComponent],
    declarations: [BonusSettingComponent, CreateBonusSettingComponent, BonusDetailsComponent, AddBonusSettingDetailsComponent, AmountSettingComponent, SiteIdsComponent],
    exports: [BonusSettingComponent],
})
export class BonusSettingModule {
}
