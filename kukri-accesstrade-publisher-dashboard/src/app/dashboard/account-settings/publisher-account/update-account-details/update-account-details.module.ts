import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule, DateRangePickerModule, SingleSelectorModule } from '../../../../shared/modules';
import { UpdateAccountDetailsComponent } from './update-account-details.component';
import { UpdateCorporateAccountComponent } from './update-corporate-account/update-corporate-account.component';
import { UpdateIndividualAccountComponent } from './update-individual-account/update-individual-account.component';
import { MatDialogModule } from '@angular/material';
import { DirectivesModule } from '../../../../shared/modules/directives.module';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        SingleSelectorModule,
        DateRangePickerModule,
        MatDialogModule,
        DirectivesModule
    ],
    declarations: [UpdateAccountDetailsComponent, UpdateCorporateAccountComponent, UpdateIndividualAccountComponent],
    exports: [UpdateAccountDetailsComponent],
    entryComponents: [UpdateCorporateAccountComponent, UpdateIndividualAccountComponent]
} )

export class UpdateAccountDetailsModule {

}
