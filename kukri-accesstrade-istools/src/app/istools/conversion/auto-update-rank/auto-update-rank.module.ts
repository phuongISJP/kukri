import { NgModule } from '@angular/core';
import { AutoUpdateRankComponent } from './auto-update-rank.component';
import { TranslateModule } from '@ngx-translate/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {
    AtPaginationModule,
    DateRangePickerModule,
    LoaderModule,
    MultilineNumberValidatorModule,
    MultiSelectorModule,
    NumberValidatorModule,
    PaginationGroupModule,
    PaginationModule,
    PipesModule,
    PopupModule,
    ToggleSwitchButtonModule,
    UniqueValueValidatorModule
} from '../../../shared';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { AlertModule } from '../../../shared/modules/alert.module';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSelectModule } from '@angular/material/select';
import {
    CreateNewSettingComponent
} from './create-new-setting/create-new-setting.component';
import { SettingDetailComponent } from './setting-detail/setting-detail.component';
import { MatInputModule } from '@angular/material/input';
import { RouterModule } from '@angular/router';
import {
    UpdateRankSettingComponent
} from './update-rank-setting/update-rank-setting.component';
import { RankHistoryComponent } from './rank-history/rank-history.component';
import { PublisherIdsComponent } from './publisher-ids/publisher-ids.component';

@NgModule( {
    declarations: [
        AutoUpdateRankComponent,
        CreateNewSettingComponent,
        SettingDetailComponent,
        PublisherIdsComponent,
        UpdateRankSettingComponent,
        RankHistoryComponent
    ],
    imports: [
        TranslateModule,
        FormsModule,
        CommonModule,
        PaginationModule,
        MatButtonModule,
        MatFormFieldModule,
        NumberValidatorModule,
        MultilineNumberValidatorModule,
        AlertModule,
        LoaderModule,
        MatCheckboxModule,
        MatTabsModule,
        MultiSelectorModule,
        PopupModule,
        ReactiveFormsModule,
        DateRangePickerModule,
        MatSelectModule,
        PipesModule,
        ToggleSwitchButtonModule,
        PaginationGroupModule,
        MatInputModule,
        RouterModule,
        UniqueValueValidatorModule,
        AtPaginationModule
    ],
    entryComponents: [CreateNewSettingComponent, SettingDetailComponent, UpdateRankSettingComponent, RankHistoryComponent],
    exports: [AutoUpdateRankComponent]
} )
export class AutoUpdateRankModule {
}
