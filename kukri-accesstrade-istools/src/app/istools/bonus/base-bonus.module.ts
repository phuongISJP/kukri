import { NgModule } from '@angular/core';
import { BaseBonusComponent } from './base-bonus.component';
import { RouterModule } from '@angular/router';
import {
    BonusService,
    CountryService,
    FileService,
    LocalizationService,
    MomentService,
    PermissionService,
    StaffAccountService
} from '../../shared';
import { BonusSettingModule } from './bonus-setting/bonus-setting.module';
import { FixedBonusModule } from './fixed-bonus/fixed-bonus.module';


@NgModule({
    imports: [
        RouterModule,
        BonusSettingModule,
        RouterModule,
        FixedBonusModule
    ],
    providers: [FileService, CountryService, MomentService, PermissionService, LocalizationService, StaffAccountService, BonusService],
    declarations: [BaseBonusComponent],
    exports: [BaseBonusComponent]
})

export class BaseBonusModule {
}
