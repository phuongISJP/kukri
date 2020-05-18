import { NgModule } from '@angular/core';
import { BaseModule } from '../../../shared/modules';
import { ClipModule } from 'ng2-clip';
import { InvitationUrlComponent } from './invitation-url.component';
import { PublisherAccountModule } from '../../account-settings/publisher-account/publisher-account.module';
import { PublisherAccountService, ReferralService } from 'src/app/shared';

@NgModule( {
    imports: [
        BaseModule,
        ClipModule
    ],
    providers: [PublisherAccountService, ReferralService],
    declarations: [InvitationUrlComponent],
    exports: [InvitationUrlComponent]
} )

export class InvitationUrlModule { }