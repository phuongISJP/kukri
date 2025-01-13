import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BaseModule, LoaderModule, PipesModule } from '../../../../shared/modules';

import { ShowAccountDetailsComponent } from './show-account-details.component';
import { DirectivesModule } from '../../../../shared/modules/directives.module';
import { CorporateAccountComponent } from './corporate-account/corporate-account.component';
import { IndividualAccountComponent } from './individual-account/individual-account.component';
import { UpdatePasswordDialogModule } from '../password-block/update-password-dialog/update-password-dialog.module';
import { PasswordBlockModule } from '../password-block/password-block.module';
import { NgxSkeletonLoaderModule } from 'ngx-skeleton-loader';
import { NgxLoadingModule } from 'ngx-loading';

@NgModule( {
    imports: [
        BaseModule,
        FormsModule,
        LoaderModule,
        PipesModule,
        DirectivesModule,
        UpdatePasswordDialogModule,
        PasswordBlockModule,
        NgxSkeletonLoaderModule,
        NgxLoadingModule,
    ],
    declarations: [ShowAccountDetailsComponent, CorporateAccountComponent, IndividualAccountComponent],
    exports: [ShowAccountDetailsComponent, IndividualAccountComponent]
})

export class ShowAccountDetailsModule { }
