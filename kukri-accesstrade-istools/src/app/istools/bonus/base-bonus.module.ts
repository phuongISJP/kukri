import {NgModule} from '@angular/core';
import {FixedBonusModule} from './fixed-bonus/fixed-bonus.module';
import {BaseBonusComponent} from './base-bonus.component';
import {RouterModule} from '@angular/router';
import {
    BonusService,
    CountryService,
    FileService,
    LocalizationService,
    MomentService,
    PermissionService,
    StaffAccountService
} from '../../shared';


@NgModule({
    imports: [
        FixedBonusModule,
        RouterModule,
    ],
    providers: [FileService, CountryService, MomentService, PermissionService, LocalizationService, StaffAccountService, BonusService],
    declarations: [BaseBonusComponent],
    exports: [BaseBonusComponent]
})

export class BaseBonusModule {
}